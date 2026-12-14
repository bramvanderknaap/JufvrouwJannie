(function(){
"use strict";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const wacht=ms=>new Promise(r=>setTimeout(r,reduce?Math.min(ms,120):ms));
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");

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
  pen:'<path d="M4.5 19.5l4-1 10-10-3-3-10 10z"/><path d="M13.5 7.5l3 3"/>',
  wereld:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.3 2.4 3.4 5.2 3.4 8.5s-1.1 6.1-3.4 8.5c-2.3-2.4-3.4-5.2-3.4-8.5s1.1-6.1 3.4-8.5z"/>',
  hart:'<path d="M12 19.5s-7.5-4.4-7.5-9.6A4.1 4.1 0 0 1 12 7.6a4.1 4.1 0 0 1 7.5 2.3c0 5.2-7.5 9.6-7.5 9.6z"/>',
  kopie:'<rect x="8" y="8" width="11.5" height="11.5" rx="2.2"/><path d="M15.5 8V6.2a1.7 1.7 0 0 0-1.7-1.7H6.2a1.7 1.7 0 0 0-1.7 1.7v7.6c0 .9.8 1.7 1.7 1.7H8"/>',
  zoek:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>',
  pijl:'<path d="M5 12h13M13 7l5 5-5 5"/>'
};
const ic=(n,cls="")=>`<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]||""}</svg>`;
function vulIconen(root=document){root.querySelectorAll("i[data-ic]").forEach(i=>{const t=document.createElement("template");t.innerHTML=ic(i.dataset.ic,i.className);i.replaceWith(t.content.firstChild)})}
vulIconen();

/* ===== opslag in deze browser (alleen gemak; alles werkt ook zonder) ===== */
const SLEUTEL="junior-v1";
let OPS={};try{OPS=JSON.parse(localStorage.getItem(SLEUTEL)||"{}")||{}}catch(e){OPS={}}
OPS.likes=OPS.likes||{};OPS.over=OPS.over||{};OPS.publiek=OPS.publiek||{};OPS.eigen=OPS.eigen||[];OPS.namen=OPS.namen||{};
function bewaar(){
  OPS.eigen=AGENTS.filter(a=>!a.termijn).map(a=>({id:a.id,naam:a.naam,omschrijving:a.omschrijving,kort:a.kort,kleur:a.kleur,svg:a.svg,artikelen:a.artikelen,versie:a.versie,herkomst:a.herkomst,
    werkkaart:a.werkkaart||null,voorbeeldvraag:a.voorbeeldvraag||"",kanNogNiet:a.kanNogNiet||"",beschrijving:a.beschrijving||"",proefzaken:a.proefzaken||[],
    tools:a.tools.map(t=>({id:t.id,aan:t.aan,zelf:t.zelf}))}));
  OPS.publiek={};AGENTS.forEach(a=>{if(a.publiek)OPS.publiek[a.id]=a.publiek});
  OPS.namen={termijn:termijnAgent().naam};
  try{localStorage.setItem(SLEUTEL,JSON.stringify(OPS))}catch(e){}
}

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

/* ===== gereedschap (sjablonen) ===== */
const TOOLS={
  wet:{naam:"Wetsartikel opzoeken",tekst:"Haalt de geldende tekst van een artikel op via wetten.overheid.nl.",kleur:"i-indigo",icoon:"§",
    schema:{name:"zoek_wetsartikel",description:"Haal de geldende tekst van een Nederlands wetsartikel op uit het Basiswettenbestand.",input_schema:{type:"object",properties:{wet:{type:"string"},artikel:{type:"string"},lid:{type:"integer"},peildatum:{type:"string"}},required:["wet","artikel"]}}},
  termijn:{naam:"Termijn berekenen",tekst:"Rekent een termijn in maanden uit en schuift de laatste dag door bij een zaterdag of zondag.",kleur:"i-oranje",svg:"kalender",
    schema:{name:"bereken_termijn",description:"Bereken de laatste dag van een wettelijke termijn, met verlenging volgens de Algemene termijnenwet.",input_schema:{type:"object",properties:{startdatum:{type:"string"},maanden:{type:"integer"},weken:{type:"integer"},dagen:{type:"integer"}},required:["startdatum"]}}},
  mail:{naam:"E-mail opstellen",tekst:"Zet een concept klaar in je mailprogramma. Verstuurt nooit zelf.",kleur:"i-blauw",svg:"brief",
    schema:{name:"maak_concept_email",description:"Zet een concept-e-mail klaar. Verstuurt niets.",input_schema:{type:"object",properties:{aan:{type:"string"},onderwerp:{type:"string"},tekst:{type:"string"}},required:["onderwerp","tekst"]}}},
  uitspraken:{naam:"Uitspraak ophalen",tekst:"Haalt een uitspraak op van rechtspraak.nl aan de hand van het ECLI-nummer, zodat hij alleen uitspraken noemt die bestaan.",kleur:"i-teal",svg:"weegschaal",
    schema:{name:"haal_uitspraak",description:"Haal een gepubliceerde uitspraak op van rechtspraak.nl aan de hand van het ECLI-nummer.",input_schema:{type:"object",properties:{ecli:{type:"string"}},required:["ecli"]}}},
  reken:{naam:"Bedrag berekenen",tekst:"Rekent rente en vergoedingen exact uit, met de percentages en maxima die in die periode golden.",kleur:"i-groen",icoon:"€",
    schema:{name:"bereken_bedrag",description:"Bereken wettelijke rente of een wettelijke vergoeding met de historische percentages en maxima.",input_schema:{type:"object",properties:{soort:{type:"string"},hoofdsom:{type:"number"},van:{type:"string",format:"date"},tot:{type:"string",format:"date"}},required:["soort"]}}},
  stuk:{naam:"Stuk uit het dossier lezen",tekst:"Leest een processtuk of productie die je meegeeft.",kleur:"i-grijs",svg:"doc",
    schema:{name:"lees_stuk",description:"Lees de tekst van een stuk dat de gebruiker meegaf.",input_schema:{type:"object",properties:{naam:{type:"string"}},required:["naam"]}}}
};
const maakTool=(id,aan=true,zelf=true)=>Object.assign({id,aan,zelf},TOOLS[id]);

/* ===== agents ===== */
const ART=(kop,...leden)=>({kop,leden});
const TERMIJN_ART=[
  ART("Rol","Je bent termijnbewaker op een advocatenkantoor en werkt in civiele zaken."),
  ART("Taak","Je berekent de termijn voor hoger beroep tegen een vonnis.","Als daarom wordt gevraagd, zet je een korte e-mail aan de cliënt klaar."),
  ART("Werkwijze","Je zoekt eerst het wetsartikel op dat de termijn regelt.","Je rekent de termijn uit met het rekengereedschap, nooit uit je hoofd.","Je gaat na of de laatste dag op een zaterdag, zondag of feestdag valt."),
  ART("Grenzen","Je noemt nooit een termijn zonder het wetsartikel waarop hij berust.","Je verstuurt nooit zelf iets.","Weet je iets niet zeker, dan zeg je dat."),
  ART("Antwoord","Je begint met de datum, legt in twee zinnen uit hoe je eraan komt en noemt dan je bronnen.",'Je sluit af met: "Controleer deze termijn zelf voordat je erop vertrouwt."')
];
const S={versie:3,reken:rekenV3,model:"online",maxStap:8,
  tests:[
    {vonnis:"2026-10-02",verwacht:"2027-01-04",wat:"Laatste dag op een zaterdag"},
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
const AGENTS=[{id:"termijn",termijn:true,naam:(OPS.namen&&OPS.namen.termijn)||"Termijnbewaker",
  omschrijving:"Berekent de termijn voor hoger beroep tegen een vonnis en zet op verzoek een e-mail aan de cliënt klaar.",
  kort:"Termijn voor hoger beroep, met e-mail aan de cliënt.",kleur:"i-indigo",svg:"kalender",artikelen:TERMIJN_ART,proefzaken:[],
  werkkaart:{jij_geeft:"De datum van het vonnis",hij_doet:["Zoekt het wetsartikel op dat de termijn regelt","Rekent de termijn uit, met weekenden en feestdagen","Zet op verzoek een e-mail aan de cliënt klaar"],jij_krijgt:"De laatste dag om hoger beroep in te stellen, met het wetsartikel",wacht_op_jou:"Voordat hij een e-mail klaarzet"},
  tools:[maakTool("wet"),maakTool("termijn"),maakTool("mail",true,false),maakTool("uitspraken",false)],publiek:OPS.publiek.termijn||null,herkomst:null}];
const termijnAgent=()=>AGENTS.find(a=>a.termijn);
Object.defineProperty(S,"versie",{get:()=>termijnAgent().versie,set:v=>{termijnAgent().versie=v}});
termijnAgent().versie=3;
OPS.eigen.forEach(e=>{try{AGENTS.push(Object.assign({},e,{tools:e.tools.filter(t=>TOOLS[t.id]).map(t=>maakTool(t.id,t.aan,t.zelf)),publiek:OPS.publiek[e.id]||null}))}catch(x){}});
let huidig=AGENTS[0];

/* ===== modellen om mee te beginnen ===== */
const MODELLEN=[
  {sleutel:"bronnen",naam:"Bronnencheck processtuk",kort:"Zoekt elk wetsartikel en elke uitspraak in een stuk op",kleur:"i-teal",svg:"doc",
    omschrijving:"Haalt alle wetsartikelen en uitspraken uit een processtuk, zoekt ze een voor een op en meldt wat niet klopt.",
    artikelen:[ART("Rol","Je bent procesmedewerker op een advocatenkantoor."),ART("Taak","Je controleert of de bronnen in een processtuk kloppen."),
      ART("Werkwijze","Je maakt eerst een lijst van alle wetsartikelen en ECLI-nummers in het stuk.","Je zoekt elke bron op; je vertrouwt niet op je geheugen.","Je vergelijkt wat het stuk over de bron zegt met de tekst die je vond."),
      ART("Grenzen","Je verandert zelf niets aan het stuk.","Vind je een bron niet, dan zeg je dat en gok je niet."),ART("Antwoord","Je geeft een lijst per bron: gevonden, niet gevonden of klopt niet, met de vindplaats.")],
    tools:["wet","uitspraken","stuk"]},
  {sleutel:"rente",naam:"Wettelijke rente",kort:"Per periode met het percentage dat toen gold",kleur:"i-groen",svg:"klok",
    omschrijving:"Berekent de wettelijke rente over een vordering, per periode met het percentage dat toen gold, inclusief rente op rente per jaar.",
    artikelen:[ART("Rol","Je bent juridisch medewerker op een advocatenkantoor."),ART("Taak","Je berekent de wettelijke rente over een vordering."),
      ART("Werkwijze","Je stelt eerst vast of het om een consumententransactie of een handelstransactie gaat (art. 6:119 of 6:119a BW).","Je rekent met het rekengereedschap, nooit uit je hoofd.","Je telt de rente aan het eind van elk jaar bij de hoofdsom."),
      ART("Grenzen","Je noemt geen bedrag zonder de periodes en percentages erbij.","Weet je de vervaldatum niet zeker, dan vraag je ernaar."),ART("Antwoord","Je begint met het totaalbedrag en geeft daarna een tabel per periode.")],
    tools:["wet","reken","stuk"]},
  {sleutel:"wacht",naam:"Jurisprudentiewacht",kort:"Houdt nieuwe uitspraken over jouw onderwerpen bij",kleur:"i-indigo",svg:"weegschaal",
    omschrijving:"Zoekt elke week nieuwe uitspraken over jouw onderwerpen op rechtspraak.nl en zet een overzicht klaar in je mail.",
    artikelen:[ART("Rol","Je bent kennismedewerker op een advocatenkantoor."),ART("Taak","Je houdt nieuwe uitspraken bij over de onderwerpen die de advocaat opgeeft."),
      ART("Werkwijze","Je zoekt per onderwerp naar uitspraken van de afgelopen week.","Je leest van elke uitspraak de beslissing, niet alleen de samenvatting.","Je slaat uitspraken over die je vorige week al meldde."),
      ART("Grenzen","Je noemt alleen uitspraken die je echt vond, met ECLI-nummer.","Je verstuurt nooit zelf iets."),ART("Antwoord","Per onderwerp twee of drie regels per uitspraak, met de link.")],
    tools:["uitspraken","mail"]}
];
const ECHT_TOOLS=["wet","termijn","uitspraken","mail"];
function nieuweAgent(m,extra={}){
  const a=Object.assign({id:"a"+Date.now().toString(36),termijn:false,naam:m.naam,omschrijving:m.omschrijving,kort:m.kort,kleur:m.kleur,svg:m.svg,
    artikelen:JSON.parse(JSON.stringify(m.artikelen)),versie:1,publiek:null,herkomst:null,
    tools:Object.keys(TOOLS).filter(id=>ECHT_TOOLS.includes(id)||m.tools.includes(id)).map(id=>maakTool(id,m.tools.includes(id),id!=="mail"))},extra);
  AGENTS.push(a);bewaar();return a;
}
function opzetVan(tekst){
  const t=tekst.toLowerCase();
  if(/bron|ecli|verwijzing|citaat|bestaan/.test(t))return MODELLEN[0];
  if(/rente/.test(t))return MODELLEN[1];
  if(/nieuwe uitspraken|jurisprudentie|bijhouden/.test(t))return MODELLEN[2];
  const zin=tekst.replace(/\s+/g," ").trim().replace(/[.!?]+$/,"");
  return {naam:"Nieuwe agent",kort:zin.length>60?zin.slice(0,58)+"…":zin,kleur:"i-paars",svg:"persoon",omschrijving:zin+".",
    artikelen:[ART("Rol","Je bent juridisch medewerker op een advocatenkantoor."),ART("Taak",zin+"."),
      ART("Werkwijze","Je leest eerst de opdracht en de stukken die je krijgt.","Je zoekt elk wetsartikel op voordat je het noemt."),
      ART("Grenzen","Je verstuurt nooit zelf iets.","Weet je iets niet zeker, dan zeg je dat."),ART("Antwoord","Je begint met de kern en noemt daarna je bronnen.")],
    tools:["wet","stuk"]};
}

/* ===== bibliotheek (voorbeelden, nog zonder echte auteurs) ===== */
const GEBIEDEN=["Civiel procesrecht","Arbeidsrecht","Huurrecht","Verbintenissenrecht","Privacyrecht","Ondernemingsrecht","Algemeen"];
const BIEB=[
  {id:"b1",naam:"Appeltermijn-check",auteur:"",gebied:"Civiel procesrecht",likes:214,over:61,proef:[18,18],datum:"2026-11-28",kleur:"i-indigo",svg:"kalender",
    omschrijving:"Rekent de termijn voor hoger beroep en cassatie uit, met weekenden en feestdagen, en noemt steeds het wetsartikel.",
    artikelen:[ART("Taak","Je berekent de termijn voor hoger beroep of cassatie tegen een uitspraak."),ART("Werkwijze","Je zoekt eerst op welk artikel de termijn regelt.","Je rekent met het rekengereedschap, nooit uit je hoofd.","Je houdt rekening met de Algemene termijnenwet."),ART("Grenzen","Je noemt nooit een datum zonder bron.")],tools:["wet","termijn","uitspraken"]},
  {id:"b9",naam:"Bronnencheck processtuk",auteur:"",gebied:"Algemeen",likes:251,over:88,proef:[12,12],datum:"2026-11-12",kleur:"i-teal",svg:"doc",
    omschrijving:"Zoekt elk wetsartikel en elke ECLI in een processtuk op en meldt wat niet bestaat, vervallen is of iets anders zegt dan het stuk beweert.",
    artikelen:[ART("Taak","Je controleert of de bronnen in een processtuk kloppen."),ART("Werkwijze","Je maakt eerst een lijst van alle wetsartikelen en ECLI-nummers.","Je zoekt elke bron op.","Je vergelijkt wat het stuk zegt met de tekst die je vond."),ART("Grenzen","Vind je een bron niet, dan zeg je dat en gok je niet.")],tools:["wet","uitspraken","stuk"]},
  {id:"b10",naam:"Wettelijke rente",auteur:"",gebied:"Verbintenissenrecht",likes:187,over:40,proef:[10,10],datum:"2026-11-20",kleur:"i-groen",svg:"klok",
    omschrijving:"Berekent de wettelijke rente (art. 6:119 en 6:119a BW) per periode met het percentage dat toen gold, inclusief rente op rente per jaar.",
    artikelen:[ART("Taak","Je berekent de wettelijke rente over een vordering."),ART("Werkwijze","Je bepaalt eerst of art. 6:119 of 6:119a BW geldt.","Je rekent met het rekengereedschap, per periode.","Je telt de rente elk jaar bij de hoofdsom."),ART("Grenzen","Je noemt geen bedrag zonder de periodes en percentages.")],tools:["wet","reken","stuk"]},
  {id:"b11",naam:"Jurisprudentiewacht",auteur:"",gebied:"Algemeen",likes:142,over:35,proef:[7,8],datum:"2026-11-25",kleur:"i-indigo",svg:"weegschaal",
    omschrijving:"Zoekt elke week nieuwe uitspraken over jouw onderwerpen op rechtspraak.nl en zet een overzicht met links klaar in je mail.",
    artikelen:[ART("Taak","Je houdt nieuwe uitspraken bij over de opgegeven onderwerpen."),ART("Werkwijze","Je zoekt per onderwerp naar uitspraken van de afgelopen week.","Je slaat uitspraken over die je al meldde."),ART("Grenzen","Je noemt alleen uitspraken die je echt vond, met ECLI-nummer.","Je verstuurt nooit zelf iets.")],tools:["uitspraken","mail"]},
  {id:"b12",naam:"Transitievergoeding",auteur:"",gebied:"Arbeidsrecht",likes:133,over:28,proef:[15,15],datum:"2026-10-30",kleur:"i-oranje",svg:"weegschaal",
    omschrijving:"Rekent de transitievergoeding uit (art. 7:673 BW) op basis van loon en dienstjaren, met het maximum dat in dat jaar geldt.",
    artikelen:[ART("Taak","Je berekent de transitievergoeding."),ART("Werkwijze","Je haalt begin- en einddatum en het loon uit de stukken.","Je zoekt het maximum van dat jaar op.","Je rekent met het rekengereedschap."),ART("Grenzen","Ontbreekt een gegeven, dan vraag je ernaar.")],tools:["wet","reken","stuk"]},
  {id:"b6",naam:"Huurverhoging nagaan",auteur:"",gebied:"Huurrecht",likes:96,over:22,proef:[14,14],datum:"2026-11-03",kleur:"i-groen",svg:"map",
    omschrijving:"Zoekt het maximale verhogingspercentage voor dat jaar op, rekent na of het voorstel daarbinnen blijft en noemt de termijn voor bezwaar.",
    artikelen:[ART("Taak","Je gaat na of een huurverhoging aan de wettelijke regels voldoet."),ART("Werkwijze","Je zoekt het maximum voor dat jaar op.","Je rekent het voorstel na.","Je rekent de termijnen uit."),ART("Grenzen","Weet je iets niet zeker, dan zeg je dat.")],tools:["wet","reken","termijn"]},
  {id:"b7",naam:"Verjaring in kaart",auteur:"",gebied:"Verbintenissenrecht",likes:78,over:19,proef:[20,21],datum:"2026-11-16",kleur:"i-paars",svg:"klok",
    omschrijving:"Zoekt per vordering de verjaringstermijn op (onder meer art. 3:307-3:311 BW), leest stuitingsbrieven uit het dossier en rekent de einddatum uit.",
    artikelen:[ART("Taak","Je bepaalt per vordering wanneer hij verjaart."),ART("Werkwijze","Je bepaalt eerst wat voor vordering het is.","Je zoekt het artikel op dat de termijn regelt.","Je zoekt in het dossier naar stuitingshandelingen en rekent vanaf de laatste."),ART("Grenzen","Je noemt geen termijn zonder bron.")],tools:["wet","termijn","stuk"]},
  {id:"b13",naam:"Rolkalender bijwerken",auteur:"",gebied:"Civiel procesrecht",likes:64,over:12,proef:[9,9],datum:"2026-11-27",kleur:"i-blauw",svg:"kalender",
    omschrijving:"Leest nieuwe rolberichten en oproepingen, rekent elke uiterste datum uit en zet herinneringen klaar. Verstuurt niets.",
    artikelen:[ART("Taak","Je houdt de proceshandelingen en uiterste data bij."),ART("Werkwijze","Je leest elk nieuw rolbericht.","Je rekent elke termijn uit met het rekengereedschap.","Je zet een herinnering klaar ruim voor de uiterste datum."),ART("Grenzen","Je verstuurt nooit zelf iets.")],tools:["stuk","termijn","mail"]}
];
const wie=b=>b.auteur||"Voorbeeldagent";
const likes=b=>b.likes+(OPS.likes[b.id]?1:0);
const overgenomen=b=>b.over+(OPS.over[b.id]||0);
function eigenInBieb(){
  return AGENTS.filter(a=>a.publiek).map(a=>{
    const tu=a.termijn?testUit:[];
    return {id:"eigen-"+a.id,eigen:a,naam:a.naam,auteur:"Jij",plaats:"",gebied:a.publiek.gebied,likes:0,over:0,
      proef:a.termijn?[tu.filter(u=>u&&u.ok).length,S.tests.length]:null,datum:a.publiek.datum,kleur:a.kleur,svg:a.svg,omschrijving:a.publiek.omschrijving,artikelen:a.artikelen,tools:a.tools.filter(t=>t.aan).map(t=>t.id)};
  });
}
const alleBieb=()=>[...eigenInBieb(),...BIEB];

const DAGEN=["zondag","maandag","dinsdag","woensdag","donderdag","vrijdag","zaterdag"];
const MAANDEN=["januari","februari","maart","april","mei","juni","juli","augustus","september","oktober","november","december"];
function datum(iso,metDag=true){const [j,m,d]=iso.split("-").map(Number);const w=new Date(Date.UTC(j,m-1,d)).getUTCDay();return (metDag?DAGEN[w]+" ":"")+d+" "+MAANDEN[m-1]+" "+j}
const vandaag=()=>new Date().toISOString().slice(0,10);
function geleden(iso){const d=Math.round((Date.parse(vandaag())-Date.parse(iso))/864e5);return d<=0?"vandaag":d===1?"gisteren":d<7?d+" dagen geleden":d<14?"vorige week":d<31?Math.floor(d/7)+" weken geleden":datum(iso,false)}

/* ===== uitleg (popovers) ===== */
const INFO={
  agent:["Wat is een agent?","Een taalmodel dat zelf stappen zet om een taak af te ronden. Het denkt, gebruikt gereedschap, bekijkt de uitkomst en gaat door tot het klaar is.","In vaktermen: een agent"],
  instructie:["Wat is de instructie?","De vaste tekst die het model bij elke taak meekrijgt. Het onthoudt zelf niets, dus de instructie gaat elke ronde opnieuw mee. Schrijf haar zoals je een stagiair instrueert: kort, concreet, met de volgorde erin.","In vaktermen: de systeemprompt"],
  gereedschap:["Wat is gereedschap?","Een taalmodel kan zelf niets opzoeken of uitrekenen. Het kan alleen vragen om een gereedschap; de software voert het uit en geeft de uitkomst terug. Zo weet je waar elk gegeven vandaan komt.","In vaktermen: tools, of function calling"],
  stukken:["Stukken en geheugen","Het model weet veel, maar niet wat er in je kantoor speelt of wat er na zijn training veranderde. Stukken kan hij erbij pakken. Met geheugen bewaart hij aantekeningen uit eerdere taken.","In vaktermen: context, retrieval en memory"],
  regels:["Waarom regels?","Een agent zet zelf stappen. Daarom spreek je vooraf af wat hij zelfstandig mag en waar hij op jou wacht. Opzoeken en rekenen is onschuldig; iets klaarzetten niet altijd.","In vaktermen: guardrails en human in the loop"],
  proefzaken:["Waarom proefzaken?","Een agent kan overtuigend klinken en toch fout zitten. Met proefzaken vergelijk je zijn antwoord met de uitkomst die jij kent. Na elke wijziging draai je ze opnieuw.","In vaktermen: evaluaties, of evals"],
  proefdraaien:["Wat zie je hier?","De agent werkt in rondes: denken, doen, bekijken. Paars is nadenken, blauw is gereedschap, oranje is een moment waarop hij op jouw paraaf wacht, groen is het antwoord.","In vaktermen: de agent loop"],
  register:["Waarom een register?","Jij blijft verantwoordelijk voor wat je met een antwoord doet. Het register laat zien welk artikel is opgehaald, welke berekening is gemaakt en wie een paraaf gaf.","In vaktermen: een trace, of audit trail"],
  delen:["Waarom delen?","Een goede agent bouwen kost tijd. Als je hem deelt, kunnen andere advocaten hem gebruiken, waarderen en verbeteren. Zij zien je instructie, gereedschap, regels en de uitslag van je proefzaken. Nooit je stukken, geheugen of register.","Vergelijkbaar met: een openbare repository op GitHub"],
  bibliotheek:["Wat is de Bibliotheek?","De plek waar advocaten hun agents met elkaar delen. Een waardering laat zien dat een collega hem goed vindt werken. Overnemen geeft je een eigen kopie die je zelf aanpast; het origineel verandert niet.","Vergelijkbaar met: sterren en forks op GitHub"]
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
  start:["Hoe begin ik?","Welke agent past bij mijn praktijk?"],overzicht:["Wat moet ik nu doen?","Wat kan er beter aan deze agent?"],instructie:["Hoe schrijf ik een goede instructie?","Waarom werkt een werkwijze in stappen?"],
  gereedschap:["Waarom vraagt e-mail om mijn paraaf?"],stukken:["Welke stukken heeft hij nodig?"],regels:["Wanneer kies ik het lokale model?"],
  mag:["Waarom vraagt e-mail om mijn paraaf?","Welke stukken heeft hij nodig?","Wanneer kies ik het lokale model?"],
  proefzaken:["Hoeveel proefzaken heb ik nodig?"],vragen:["Waarom stopt de agent vanzelf?","Wat gebeurt er als ik niet parafeer?"],register:["Wat doe ik met een fout antwoord?"],uitleg:["Leg een ronde uit met een voorbeeld"],
  delen:["Wat zien anderen van mijn agent?","Kan ik een publicatie terugdraaien?"],bibliotheek:["Hoe kies ik een goede agent?","Wat betekent overnemen?"],gedeeld:["Wat gebeurt er als ik hem overneem?"]};
const ANTW={
  "Hoe begin ik?":"Vertel in het grote veld wat je wilt uitbesteden, zoals je het aan een stagiair zou vragen, en druk op Maak mijn agent. De Junior stelt je daarna twee of drie vragen en maakt de agent. Je kunt hem meteen uitproberen. Klopt een antwoord niet, zeg dan in één zin wat er anders moet.",
  "Wat moet ik nu doen?":()=>`Begin bij de instructie en loop dan de stappen in de zijbalk door. Onderaan elk scherm staat een knop naar de volgende stap. ${huidig.publiek?"Je agent staat al in de Bibliotheek.":"Als laatste kun je hem delen in de Bibliotheek."}`,
  "Hoe schrijf ik een goede instructie?":"Zoals je een stagiair instrueert: eerst wie hij is, dan wat de taak is, dan de volgorde van werken, dan wat hij nooit mag, en tot slot hoe het antwoord eruit moet zien. Korte zinnen, één afspraak per regel.",
  "Welke agent past bij mijn praktijk?":"Begin met een taak die vaak terugkomt en waarvan je het goede antwoord kunt controleren. Een agent loont vooral als hij zelf iets moet opzoeken, uitrekenen of bijhouden, zoals termijnen, rente of nieuwe uitspraken. Een stuk samenvatten of een brief schrijven kan elk taalmodel ook zonder agent. Kijk ook in de Bibliotheek of een collega er al een maakte.",
  "Wat kan er beter aan deze agent?":()=>!huidig.termijn?"Geef hem een paar proefzaken waarvan je het antwoord weet, zodat je kunt zien of hij goed werkt.":S.versie<4?"Proefzaak 4 gaat mis: bij een termijn die op Eerste Kerstdag eindigt, noemt hij de verkeerde dag. Bij Proefzaken kun je mijn voorstel om dat op te lossen aanvaarden.":"De proefzaken slagen. Een volgende stap is uitspraak ophalen aanzetten, met in de instructie dat hij elke uitspraak eerst opzoekt voordat hij haar noemt.",
  "Waarom werkt een werkwijze in stappen?":"Een taalmodel volgt een uitgeschreven volgorde trouwer dan een algemene opdracht. Door eerst het artikel te laten opzoeken, staat de bron al in zijn berichten voordat hij gaat rekenen.",
  "Waarom vraagt e-mail om mijn paraaf?":"Een concept-e-mail gaat over je cliënt en komt in jouw mailprogramma. Daarom wacht hij op je akkoord. Versturen kan hij helemaal niet.",
  "Welke stukken heeft hij nodig?":"Vooral je eigen kantoorafspraken, zoals de marge die jullie in de agenda aanhouden. De wettekst haalt hij zelf op, zodat hij altijd de geldende versie gebruikt.",
  "Wanneer kies ik het lokale model?":"Als stukken je computer niet mogen verlaten. Het lokale model maakt vaker fouten, dus draai de proefzaken opnieuw als je overstapt.",
  "Hoeveel proefzaken heb ik nodig?":"Genoeg om de lastige gevallen te dekken: een weekend, een feestdag, een maand met minder dagen. Tien goed gekozen zaken zeggen meer dan honderd gewone.",
  "Waarom stopt de agent vanzelf?":"Na elke ronde kijkt de software of het model nog om gereedschap vraagt. Doet het dat niet, dan is het antwoord af. Hij stopt ook bij het maximum uit Regels.",
  "Wat gebeurt er als ik niet parafeer?":"Dan hoort het model dat je geen akkoord gaf. Het gaat verder zonder die stap en zegt in zijn antwoord wat het niet heeft gedaan.",
  "Wat doe ik met een fout antwoord?":"Maak er een proefzaak van. Dan zie je na elke wijziging of dezelfde fout terugkomt. Zo is proefzaak 4 ontstaan.",
  "Leg een ronde uit met een voorbeeld":"Hij denkt: ik moet het artikel weten. Hij doet: artikel opzoeken. Hij bekijkt: drie maanden. Nieuwe ronde: rekenen, uitkomst valt op zaterdag. Laatste ronde: hij weet genoeg en antwoordt.",
  "Wat zien anderen van mijn agent?":"Je instructie, het gereedschap dat aanstaat, je regels en de uitslag van je proefzaken. Je stukken, je geheugen en je register blijven op je eigen kantoor.",
  "Kan ik een publicatie terugdraaien?":"Ja. Op dit scherm staat dan de knop Uit de Bibliotheek halen. Wie hem al overnam, houdt wel zijn eigen kopie.",
  "Hoe kies ik een goede agent?":"Kijk naar de uitslag van de proefzaken en naar het aantal waarderingen van collega's. Lees daarna de instructie: daarin staat precies wat hij doet en wat hij nooit doet.",
  "Wat betekent overnemen?":"Je krijgt een eigen kopie onder Je agents in de zijbalk. Die kun je aanpassen aan je eigen praktijk. Het origineel van je collega verandert niet.",
  "Wat gebeurt er als ik hem overneem?":"Hij komt onder Je agents in de zijbalk te staan, met dezelfde instructie en hetzelfde gereedschap. Je stukken voeg je zelf toe. Test hem daarna met je eigen proefzaken."
};
let huidigScherm="start";
const veld=$("#vraagInput");
function toonVragen(){const lijst=VRAGEN[huidigScherm]||[];openPop($("#vraagForm"),`<h4>Vraag de assistent</h4><p class="l2">Typ je vraag, of kies er een:</p><div class="vragen">${lijst.map(v=>`<button data-vraag="${esc(v)}">${esc(v)}</button>`).join("")}</div>`)}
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

/* ===== zijbalk ===== */
const STAPPEN=[
  ["instructie","Wat moet hij doen","doc","De instructie, in gewone zinnen."],
  ["mag","Wat mag hij","sleutel","Opzoeken, rekenen, stukken en wanneer hij op je paraaf wacht."],
  ["proefzaken","Klopt het","vink","Zaken waarvan je het goede antwoord al weet."]
];
const AGENTVIEWS=["overzicht","vragen",...STAPPEN.map(s=>s[0]),"delen","register"];
// oude adressen blijven werken
const OUD={proefdraaien:"vragen",gereedschap:"mag",stukken:"mag",regels:"mag"};
const ANKER={"mag-stukken":"mag","mag-regels":"mag","mag-gereedschap":"mag"};
const ALLE=["start","maken","uitleg","bibliotheek","gedeeld",...AGENTVIEWS];
// De onderdelen van een agent staan alleen open als je met die agent bezig bent.
function tekenNav(){
  const open=AGENTVIEWS.includes(huidigScherm);
  $("#navAgents").innerHTML=AGENTS.map(a=>open&&a===huidig?
    `<a href="#vragen" data-nav="vragen-kop" class="agentregel"><span class="mini ${a.kleur}">${ic(a.svg)}</span><span class="nm">${esc(a.naam)}</span>${a.publiek?`<span class="gedeeld-ic" title="Gedeeld in de Bibliotheek">${ic("wereld")}</span>`:""}</a>`+
    `<a href="#vragen" data-nav="vragen" class="sub"><span class="snr">${ic("play")}</span>Vraag stellen</a>`+
    `<a href="#overzicht" data-nav="overzicht" class="sub"><span class="snr">${ic("pen")}</span>Aanpassen</a>`+
    `<div class="substappen">`+STAPPEN.map(([v,n,i],k)=>`<a href="#${v}" data-nav="${v}" class="sub sub2"><span class="snr">${k+1}</span>${n}${v==="proefzaken"&&a.termijn?'<span class="navstand" id="navStand"></span>':""}</a>`).join("")+`</div>`+
    `<a href="#register" data-nav="register" class="sub"><span class="snr">${ic("klok")}</span>Geschiedenis</a>`+
    `<a href="#delen" data-nav="delen" class="sub"><span class="snr">${ic("wereld")}</span>Delen</a>`
    :`<a href="#vragen" class="zwak${open?"":" rustig"}" data-kies="${a.id}"><span class="mini ${a.kleur}">${ic(a.svg)}</span><span class="nm">${esc(a.naam)}</span></a>`).join("");
  markeerNav();
}
function markeerNav(){$$(".zij a[data-nav]").forEach(a=>a.setAttribute("aria-current",a.dataset.nav===huidigScherm?"page":"false"));$("#navNieuw").setAttribute("aria-current",huidigScherm==="maken"?"page":"false")}
$("#navAgents").addEventListener("click",e=>{const a=e.target.closest("[data-kies]");if(a){e.preventDefault();kies(a.dataset.kies,"vragen")}});
function kies(id,scherm){huidig=AGENTS.find(a=>a.id===id)||AGENTS[0];tekenAgent();if(location.hash==="#"+scherm)route();else location.hash=scherm}
$("#navNieuw").addEventListener("click",e=>{e.preventDefault();if(location.hash!=="#start")location.hash="start";setTimeout(()=>{$("#startVraag").focus();$("#startVraag").scrollIntoView({block:"center"})},60)});

/* ===== navigatie ===== */
let titelObs=null,gedeeldId=null;
function route(){
  let h=decodeURIComponent(location.hash.slice(1)),v=h,anker=null;
  if(OUD[h])v=OUD[h];
  if(ANKER[h]){v=ANKER[h];anker=h}
  if(h.startsWith("gedeeld:")){v="gedeeld";gedeeldId=h.slice(8)}
  if(!ALLE.includes(v))v="start";
  if(v==="gedeeld"&&!alleBieb().find(b=>b.id===gedeeldId))v="bibliotheek";
  huidigScherm=v;sluitPop();
  $$("[data-view]").forEach(s=>s.hidden=s.dataset.view!==v);
  tekenNav();
  document.body.classList.toggle("is-termijn",!!huidig.termijn);
  $("#balkProef").hidden=!AGENTVIEWS.includes(v)||v==="vragen";
  $("#inhoud").classList.toggle("breed",v==="vragen"&&document.body.classList.contains("techniek"));
  if(v==="vragen")tekenVraag();
  if(v==="maken")tekenMaken();
  if(v==="proefzaken")tekenControle();
  if(v==="start"){tekenTegels();tekenStartBieb()}
  if(v==="bibliotheek")tekenBieb();
  if(v==="gedeeld")tekenGedeeld();
  if(v==="delen")tekenDelen();
  if(v==="instructie")$("#opzetBanner").hidden=!huidig.nieuw;
  if(AGENTVIEWS.includes(v))volgendeStap(v);
  const h1=$(`[data-view="${v}"] [data-titel]`);$("#balkTitel").textContent=h1?h1.textContent.trim():"";
  if(titelObs)titelObs.disconnect();
  if(h1&&"IntersectionObserver" in window){titelObs=new IntersectionObserver(([e])=>$("#balkTitel").classList.toggle("zicht",!e.isIntersecting),{rootMargin:"-52px 0px 0px 0px"});titelObs.observe(h1)}
  const act=$(`.zij a[data-nav="${v}"]`);if(act&&innerWidth<=860)act.scrollIntoView({inline:"center",block:"nearest"});
  if(anker){requestAnimationFrame(()=>{const el=document.getElementById(anker);if(el)el.scrollIntoView({block:"start"})})}else scrollTo({top:0});
  requestAnimationFrame(groei);
}
addEventListener("hashchange",route);
addEventListener("scroll",()=>$("#balk").classList.toggle("rand",scrollY>4),{passive:true});

/* stap-aanwijzing boven en onder elk agentscherm */
function volgendeStap(v){
  const sec=$(`[data-view="${v}"]`);
  let boven=sec.querySelector(".stapnr");if(!boven){boven=document.createElement("p");boven.className="stapnr";sec.prepend(boven)}
  let onder=sec.querySelector(".volgende");if(!onder){onder=document.createElement("div");onder.className="volgende";sec.appendChild(onder)}
  const i=STAPPEN.findIndex(s=>s[0]===v);
  boven.textContent=i>=0?`${huidig.naam} aanpassen · stap ${i+1} van ${STAPPEN.length}`:v==="overzicht"?`${huidig.naam} aanpassen`:huidig.naam;
  let doel=null,kop="";
  if(v==="overzicht"){doel=STAPPEN[0];kop="Begin hier"}
  else if(i>=0&&i<STAPPEN.length-1){doel=STAPPEN[i+1];kop=`Volgende stap (${i+2} van ${STAPPEN.length})`}
  else if(v==="proefzaken"&&huidig.termijn){doel=["vragen","Stel hem een vraag","play","Klaar met aanpassen? Probeer hem uit met een eigen zaak."];kop="Klaar"}
  if(v==="vragen"||v==="register"){onder.hidden=true;return}
  if(doel){onder.hidden=false;onder.innerHTML=`<div class="tekst"><span>${kop}</span><b>${doel[1]}</b><small>${doel[3]}</small></div><a class="knop" href="#${doel[0]}">Verder${ic("pijl")}</a>`}
  else if(v==="delen"&&!huidig.publiek){onder.hidden=true}
  else if(v==="delen"){onder.hidden=false;onder.innerHTML=`<div class="tekst"><span>Klaar</span><b>Je agent is gebouwd en gedeeld</b><small>Bouw er nog een, of kijk wat collega's maakten.</small></div><a class="knop zacht" href="#bibliotheek">Naar de Bibliotheek</a>`}
  else onder.hidden=true;
}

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
addEventListener("resize",()=>requestAnimationFrame(groei));

/* ===== start ===== */
try{if(localStorage.getItem("junior-welkom-weg")==="1")$("#welkom").hidden=true}catch(e){}
$("#welkomWeg").addEventListener("click",()=>{$("#welkom").hidden=true;try{localStorage.setItem("junior-welkom-weg","1")}catch(e){}});
function tekenTegels(){
  const tu=testUit.filter(u=>u&&u.ok).length,alles=tu===S.tests.length;
  const getest=testUit.some(Boolean);
  $("#tegels").innerHTML=AGENTS.map(a=>`<a class="tegel" href="#vragen" data-kies="${a.id}"><span class="ikoon ${a.kleur}">${ic(a.svg)}</span><b>${esc(a.naam)}</b><p>${esc(a.kort)}</p>
    <span class="st">${a.termijn?(getest?`<span class="bol ${alles?"groen":"oranje"}"></span>${tu} van ${S.tests.length} proefzaken goed`:`<span class="bol"></span>Proefzaken nog niet gedraaid`):a.herkomst?`<span class="bol"></span>Overgenomen uit de Bibliotheek`:(a.proefzaken||[]).length?`<span class="bol"></span>${a.proefzaken.length} ${a.proefzaken.length===1?"proefzaak":"proefzaken"}, versie ${a.versie}`:`<span class="bol"></span>Nog niet uitgeprobeerd`}${a.publiek?` · <span class="gedeeld-tekst">${ic("wereld")}gedeeld</span>`:""}</span></a>`).join("")+
    `<button type="button" class="tegel tegel-nieuw" id="tegelNieuw"><span class="ikoon">${ic("plus")}</span><b>Nieuwe agent</b><p>Vertel wat je wilt uitbesteden. De Junior maakt hem voor je.</p></button>`;
  $("#tegelNieuw").addEventListener("click",()=>{$("#startVraag").focus();$("#startVraag").scrollIntoView({block:"center"})});
  if(false){
    const kop=document.createElement("div");kop.className="groep-kop";kop.id="modellenKop";kop.textContent="Of begin met een kant-en-klaar model";
    const g=document.createElement("div");g.className="groep met-ic";g.id="modellen";
    g.innerHTML=MODELLEN.map((m,i)=>`<button type="button" class="rij" data-model-i="${i}"><span class="ikoon ${m.kleur}">${ic(m.svg)}</span><span class="tekst">${m.naam}<small>${m.kort}</small></span>${ic("chev","chev")}</button>`).join("");
    const voet=document.createElement("p");voet.className="groep-voet";voet.textContent="Een model is een agent die al half af is. Jij past de instructie en de regels aan je praktijk aan.";
    const anker=$("#startBieb").previousElementSibling;anker.before(kop,g,voet);
    g.addEventListener("click",e=>{const b=e.target.closest("[data-model-i]");if(!b)return;const a=nieuweAgent(MODELLEN[+b.dataset.modelI]);a.nieuw=true;melding(`${a.naam} staat onder Je agents`);kies(a.id,"instructie")});
  }
}
$("#tegels").addEventListener("click",e=>{const a=e.target.closest("[data-kies]");if(a){e.preventDefault();kies(a.dataset.kies,"vragen")}});
$("#startVraag").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();$("#startForm").requestSubmit()}});
$$("[data-vul]").forEach(b=>b.addEventListener("click",()=>{$("#startVraag").value=b.dataset.vul;$("#startVraag").focus()}));
$("#startForm").addEventListener("submit",e=>{e.preventDefault();const v=$("#startVraag").value.trim();if(!v){$("#startVraag").focus();melding("Vertel eerst kort wat je wilt uitbesteden");return}
  $("#startVraag").value="";begin(v)});
function tekenStartBieb(){
  $("#startBieb").innerHTML=[...BIEB].sort((a,b)=>likes(b)-likes(a)).slice(0,3).map(b=>`<a class="rij" href="#gedeeld:${b.id}"><span class="ikoon ${b.kleur}">${ic(b.svg)}</span><span class="tekst">${esc(b.naam)}<small>${esc(b.gebied)}</small></span><span class="waarde hartjes">${ic("hart")}${likes(b)}</span>${ic("chev","chev")}</a>`).join("");
}

/* ===== overzicht ===== */
function tekenOverzicht(){
  $("#ovNaam").textContent=huidig.naam;$("#ovOmschr").textContent=huidig.omschrijving;
  $("#ovWerkkaart").innerHTML=huidig.werkkaart?werkkaartHtml(huidig):"";
  const h=$("#ovHerkomst");h.hidden=!huidig.herkomst;if(huidig.herkomst)h.innerHTML=`${ic("kopie")} Overgenomen uit de Bibliotheek: ${esc(huidig.herkomst.naam)}`;
  $("#ovInstr").textContent=`${huidig.artikelen.length} onderdelen`;
  $("#ovDelenSub").textContent=huidig.publiek?`In de Bibliotheek sinds ${datum(huidig.publiek.datum,false)}`:"Nog niet in de Bibliotheek";
  $("#ovDelen").textContent=huidig.publiek?"Gedeeld":"";
  $("#ovLikes").textContent=huidig.publiek?"0":"–";$("#ovLikesLink").textContent=huidig.publiek?"waarderingen":"nog niet gedeeld";
}
$("#naamKnop").addEventListener("click",()=>{$("#naamForm").hidden=false;$("#naamInput").value=huidig.naam;$("#naamInput").focus();$("#naamInput").select()});
$("#naamAnnuleer").addEventListener("click",()=>$("#naamForm").hidden=true);
$("#naamForm").addEventListener("submit",e=>{e.preventDefault();const n=$("#naamInput").value.trim();if(!n)return;huidig.naam=n;$("#naamForm").hidden=true;bewaar();tekenAgent();route();melding("Naam gewijzigd")});

/* ===== instructie ===== */
function tekenInstructie(){
  $("#instructieTekst").innerHTML=`<p class="titel">Instructie voor ${esc(huidig.naam)}</p>`+huidig.artikelen.map((a,i)=>`<div class="artikel" data-a="${i}"><h3><span>${i+1}</span>${esc(a.kop)}</h3>
    ${a.leden.map((l,j)=>`<div class="lid"><span class="nr">${i+1}.${j+1}</span><textarea class="schrijf" rows="1" data-l="${j}" aria-label="Afspraak ${i+1}.${j+1}">${esc(l)}</textarea></div>`).join("")}
    <button class="lid-erbij" type="button" data-erbij="${i}">+ Regel toevoegen</button></div>`).join("");
  $("#voorstel44").hidden=!huidig.termijn||huidig.v44klaar;
  systeemPrompt();requestAnimationFrame(groei);
}
$("#instructieTekst").addEventListener("input",e=>{const t=e.target.closest("textarea.schrijf");if(!t)return;
  t.style.height="auto";t.style.height=t.scrollHeight+"px";
  huidig.artikelen[+t.closest(".artikel").dataset.a].leden[+t.dataset.l]=t.value;systeemPrompt();bewaarLater()});
$("#instructieTekst").addEventListener("click",e=>{const b=e.target.closest("[data-erbij]");if(!b)return;
  const a=huidig.artikelen[+b.dataset.erbij];a.leden.push("");tekenInstructie();
  const ts=$$(`#instructieTekst .artikel[data-a="${b.dataset.erbij}"] textarea`);ts[ts.length-1].focus()});
let bT;function bewaarLater(){clearTimeout(bT);bT=setTimeout(bewaar,500)}
const instructieVan=a=>a.artikelen.map((x,i)=>"# "+x.kop+"\n"+x.leden.filter(Boolean).map((l,j)=>`${i+1}.${j+1} ${l}`).join("\n")).join("\n\n");
function systeemPrompt(){$("#systeemPrompt").textContent=instructieVan(huidig)}
$("#opzetWeg").addEventListener("click",()=>{huidig.nieuw=false;$("#opzetBanner").hidden=true});
$$("[data-v44]").forEach(b=>b.addEventListener("click",()=>{
  const t=termijnAgent();t.v44klaar=true;
  if(b.dataset.v44==="ja"){t.artikelen[3].leden.push("Je geeft geen oordeel over de kans van slagen van het hoger beroep.");tekenInstructie();
    const ls=$$('#instructieTekst .artikel[data-a="3"] .lid');ls[ls.length-1].classList.add("nieuw");melding("Toegevoegd bij Grenzen");bewaar()}
  $("#voorstel44").hidden=true;tekenOverzicht();
}));

/* ===== gereedschap ===== */
function tekenMiddelen(){
  $("#middelen").innerHTML=huidig.tools.map(t=>`<div class="rij toolrij ${t.aan?"":"uit"}" data-id="${t.id}">
    <span class="ikoon ${t.kleur}">${t.svg?ic(t.svg):t.icoon}</span>
    <div class="tekst"><b style="font-weight:500">${t.naam}</b><small>${t.tekst}</small>
      <div class="opties">Gebruikt hij <span class="seg ${t.aan?"":"uit"}"><button data-zelf="1" aria-pressed="${t.zelf}">Zelf</button><button data-zelf="0" aria-pressed="${!t.zelf}">Na je paraaf</button></span></div>
      <pre class="def tech">${esc(JSON.stringify(t.schema,null,2))}</pre></div>
    <input type="checkbox" class="schakel" ${t.aan?"checked":""} aria-label="${t.naam} aan"></div>`).join("");
  const u=huidig.tools.find(t=>t.id==="uitspraken");$("#voorstelUitspr").hidden=!huidig.termijn||!u||u.aan||huidig.vuKlaar;
}
$("#middelen").addEventListener("change",e=>{const t=huidig.tools.find(x=>x.id===e.target.closest("[data-id]").dataset.id);t.aan=e.target.checked;tekenMiddelen();stand();bewaar()});
$("#middelen").addEventListener("click",e=>{const b=e.target.closest("[data-zelf]");if(!b)return;const t=huidig.tools.find(x=>x.id===b.closest("[data-id]").dataset.id);t.zelf=b.dataset.zelf==="1";tekenMiddelen();zetSeg();stand();bewaar()});
$$("[data-vu]").forEach(b=>b.addEventListener("click",()=>{huidig.vuKlaar=true;if(b.dataset.vu==="ja"){huidig.tools.find(t=>t.id==="uitspraken").aan=true;tekenMiddelen();stand();melding("Uitspraak ophalen staat aan")}$("#voorstelUitspr").hidden=true}));

/* ===== stukken ===== */
$("#stukInput").addEventListener("change",e=>{[...e.target.files].forEach(f=>{const r=document.createElement("div");r.className="rij nieuw";
  r.innerHTML=`<span class="ikoon i-grijs">${ic("doc")}</span><span class="tekst">${esc(f.name)}<small>Alleen in deze preview, niet bewaard</small></span><select class="kies" aria-label="Gebruik"><option>Als het nodig is</option><option>Bij elke taak</option></select>`;
  $("#stukken").insertBefore(r,$("#stukken label.rij"))});stand();melding("Stuk toegevoegd")});
$("#geheugen").addEventListener("change",stand);
function privacy(){$("#privacy").textContent=S.model==="online"?"Met het online model gaat de tekst die de agent leest en schrijft via internet naar Anthropic om te worden verwerkt. Gebruik daarom in deze eerste versie geen echte cliëntgegevens.":"Met het lokale model blijft alles op je eigen laptop, via LM Studio. Er gaat niets over internet."}

/* ===== regels ===== */
function zetSeg(){
  const zoek=huidig.tools.filter(t=>t.id!=="mail"),zoekZelf=zoek.every(t=>t.zelf),m=huidig.tools.find(t=>t.id==="mail"),mailZelf=m?m.zelf:false;
  $$('[data-groep="zoek"] button').forEach((b,i)=>b.setAttribute("aria-pressed",i===0?zoekZelf:!zoekZelf));
  $$('[data-groep="klaar"] button').forEach((b,i)=>b.setAttribute("aria-pressed",i===0?mailZelf:!mailZelf));
}
$$(".seg[data-groep]").forEach(s=>s.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const zelf=b.textContent==="Zelf";
  if(s.dataset.groep==="zoek")huidig.tools.filter(t=>t.id!=="mail").forEach(t=>t.zelf=zelf);else{const m=huidig.tools.find(t=>t.id==="mail");if(m)m.zelf=zelf}zetSeg();tekenMiddelen();stand();bewaar()}));
$$("[data-stap]").forEach(b=>b.addEventListener("click",()=>{S.maxStap=Math.min(15,Math.max(2,S.maxStap+Number(b.dataset.stap)));$("#maxStap").textContent=S.maxStap;$("#cRonde").textContent=`${ronde} van ${S.maxStap}`;stand()}));
function zetModel(){$$("#modelLijst [data-model]").forEach(r=>r.querySelector(".modelvink").style.visibility=r.dataset.model===S.model?"visible":"hidden");privacy();stand()}
$$("#modelLijst [data-model]").forEach(r=>r.addEventListener("click",()=>{S.model=r.dataset.model;zetModel()}));

/* ===== stand van zaken ===== */
let testUit=[];
function stand(){
  const aan=huidig.tools.filter(t=>t.aan), na=aan.filter(t=>!t.zelf).length;
  $("#ovTools").textContent=`${aan.length} aan`;$("#ovToolsSub").textContent=aan.map(t=>t.naam).join(", ")||"Nog niets aangezet";
  const n=$$("#stukken .rij").length-1;$("#ovStuk").textContent=`${n} ${n===1?"stuk":"stukken"}`;$("#ovStukSub").textContent=$("#geheugen").checked?"Geheugen staat aan":"Geheugen staat uit";
  $("#ovRegels").textContent=`max. ${S.maxStap} stappen${na?", "+na+" na paraaf":""}`;
  $("#ovModel").textContent=S.model==="online"?"Claude":"EuroLLM";$("#ovModelSub").textContent=S.model==="online"?"Bij Anthropic, via internet":"Op je eigen laptop";
  const g=testUit.filter(u=>u&&u.ok).length,t=S.tests.length,alles=g===t;
  $("#ovVersie").textContent=huidig.versie;
  $("#ovProefLabel").textContent=huidig.termijn?"Proefzaken goed":"Proefzaken";
  if(huidig.termijn){
    const niets=ECHT&&!testUit.some(Boolean);$("#ovProef").textContent=niets?"–":`${g} van ${t}`;$("#ovProefLink").textContent=niets?"nog niet getoetst":"goed";$("#ovGewijzigd").textContent=`gewijzigd op ${S.versie>3?"30":"26"} november`;
    $("#ovVoorstel").hidden=ECHT?!testUit.some(u=>u&&!u.ok):alles;
    if(ECHT){const mis=testUit.filter(u=>u&&!u.ok).length;$("#ovVoorstel p").innerHTML=`<b>${mis} ${mis===1?"proefzaak gaat":"proefzaken gaan"} mis.</b> Bekijk wat de agent antwoordde.`}
  }else{const n=(huidig.proefzaken||[]).length;$("#ovProef").textContent=n?String(n):"–";$("#ovProefLink").textContent=n?(n===1?"proefzaak":"proefzaken"):"nog geen proefzaken";$("#ovGewijzigd").textContent=huidig.herkomst?"overgenomen":huidig.versie>1?"aangepast na je opmerkingen":"eerste versie";$("#ovVoorstel").hidden=true}
  const nv=$("#navStand");if(nv&&huidig.termijn){const getest=testUit.some(Boolean);nv.textContent=getest?`${g}/${t}`:"";nv.className="navstand"+(getest?(alles?" ok":" mis"):"");nv.title=getest?`${g} van ${t} proefzaken goed`:""}
  $("#pzUitslag").textContent=ECHT&&!testUit.some(Boolean)?"Nog niet getoetst":`${g} van ${t} goed`;
  const omtrek=119.4;$("#ringVoor").style.strokeDashoffset=omtrek*(1-g/t);$("#ringVoor").style.stroke=alles?"var(--groen-vul)":"var(--oranje-vul)";
}
function tekenAgent(){tekenNav();tekenOverzicht();tekenInstructie();tekenMiddelen();zetSeg();stand()}

/* ===== proefzaken ===== */
function draaiTest(t){const r=S.reken(t.vonnis,3);return {uitkomst:r.laatste_dag,ok:r.laatste_dag===t.verwacht}}
function tekenTests(bezig=-1){
  if(ECHT)return tekenTestsEcht();
  $("#testLijst").innerHTML=`<div class="rij testrij kop"><span>Nr.</span><span>Proefzaak</span><span>Juiste laatste dag</span><span>Antwoord van de agent</span><span></span></div>`+
  S.tests.map((t,i)=>{const u=testUit[i];let oorz="";
    if(u&&!u.ok)oorz=(S.versie<4&&rekenV4(t.vonnis,3).laatste_dag===t.verwacht)?`<div class="oorzaak">${datum(u.uitkomst,false)} is een feestdag; het rekengereedschap slaat alleen weekenden over.</div>`:`<div class="oorzaak">Wijkt af. Controleer eerst of de proefzaak klopt.</div>`;
    return `<div class="rij testrij"><span class="n">${i+1}</span><span>${t.wat}<small>Vonnis ${datum(t.vonnis,false)}</small></span><span>${datum(t.verwacht)}</span>
      <span>${i===bezig?'<span class="l2">Wordt getoetst…</span>':u?datum(u.uitkomst)+oorz:'<span class="l2">Nog niet getoetst</span>'}</span>
      <span>${i===bezig||!u?"":`<span class="status-ic ${u.ok?"ok":"mis"}" aria-label="${u.ok?"juist":"onjuist"}">${ic(u.ok?"vinkje":"kruis")}</span>`}</span></div>`}).join("");
}
function tekenTestsEcht(){
  $("#testLijst").innerHTML=`<div class="rij testrij kop"><span>Nr.</span><span>Proefzaak</span><span>Juiste laatste dag</span><span>Antwoord van de agent</span><span></span></div>`+
  S.tests.map((t,i)=>{const u=testUit[i],bezig=pzBezig.has(i);
    const ant=bezig?'<span class="l2">Wordt getoetst…</span>':!u?'<span class="l2">Nog niet getoetst</span>':u.fout?`<span class="oorzaak" style="margin:0">Mislukt: ${esc(u.fout)}</span>`:
      `${u.uitkomst?datum(u.uitkomst):'<span class="l2">Geen datum in het antwoord</span>'}${u.ok?"":'<div class="oorzaak">Wijkt af van de juiste dag.</div>'}<details class="pz-antwoord"><summary>Lees het antwoord</summary><div>${esc(u.antwoord||"")}</div></details>`;
    return `<div class="rij testrij"><span class="n">${i+1}</span><span>${esc(t.wat)}<small>Vonnis ${datum(t.vonnis,false)}</small></span><span>${datum(t.verwacht)}</span>
      <span>${ant}</span><span>${bezig||!u?"":`<span class="status-ic ${u.ok?"ok":"mis"}" aria-label="${u.ok?"juist":"onjuist"}">${ic(u.ok?"vinkje":"kruis")}</span>`}</span></div>`}).join("");
}
async function testAlles(){
  if(ECHT)return testAllesEcht();
  const k=$("#testKnop");k.disabled=true;k.textContent="Bezig…";testUit=[];
  for(let i=0;i<S.tests.length;i++){tekenTests(i);await wacht(380);testUit[i]=draaiTest(S.tests[i])}
  tekenTests();k.disabled=false;k.textContent="Draai alle proefzaken";$("#pzSub").textContent="Zojuist gedraaid met versie "+S.versie;stand();
  const g=testUit.filter(u=>u.ok).length;melding(`${g} van ${S.tests.length} proefzaken goed`);
}
$("#testKnop").addEventListener("click",testAlles);
$("#nieuwTest").addEventListener("submit",e=>{e.preventDefault();const v=$("#ntVonnis").value,w=$("#ntVerwacht").value;if(!v||!w)return;
  S.tests.push({vonnis:v,verwacht:w,wat:"Eigen proefzaak"});if(ECHT){tekenTests();stand();melding("Toegevoegd. Draai de proefzaken om hem te toetsen.");return}testUit.push(draaiTest(S.tests[S.tests.length-1]));tekenTests();stand();melding("Proefzaak toegevoegd en getoetst")});
function pzVoorstel(){
  $("#pzVoorstel").innerHTML=`<div class="voorstel"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${IC.lamp}</svg><div><p><b>Proefzaak 4: Eerste Kerstdag niet meegeteld.</b> Op 25 december eindigt de termijn op een feestdag; art. 1 lid 1 Atw schuift hem dan door. Voorstel: laat het rekengereedschap <ins>ook de feestdagen van art. 3 Atw overslaan</ins>, plus Goede Vrijdag.</p>
    <div class="acties"><button class="knop klein" id="losOp">Pas het rekengereedschap aan</button><button class="platknop" id="negeerOp">Negeer</button></div></div></div>`;
  $("#losOp").addEventListener("click",losOp);$("#negeerOp").addEventListener("click",()=>$("#pzVoorstel").innerHTML="");
}
async function losOp(){
  S.reken=rekenV4;S.versie=4;const t=termijnAgent().tools.find(x=>x.id==="termijn");t.tekst="Rekent een termijn in maanden uit en schuift de laatste dag door bij een zaterdag, zondag of feestdag.";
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
 ['    system: instructie,   // de tekst uit Instructie','denk'],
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
  [["arcDenk","denk"],["arcDoe","doe"],["arcKijk","kijk"]].forEach(([id,k])=>{const el=document.getElementById(id);el.classList.toggle("aan",k===f);el.classList.toggle("wacht",f==="paraaf"&&k==="doe")});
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
const ART339="De termijn voor het instellen van hoger beroep is drie maanden, te rekenen van de dag van de uitspraak van het vonnis dan wel de dag van de mondelinge uitspraak als bedoeld in artikel 29a.";

/* ===== vraag stellen: formulier, en het antwoord bovenaan ===== */
let vrEigen=false,vrSoort="gewoon";
let vrVoor=null,vrVolgende=null;
function tekenVraag(){
  const t=!!huidig.termijn;
  if(vrVoor!==huidig.id){vrVoor=huidig.id;
    if(!loopt){$("#uitkomst").hidden=true;$("#hoeKwam").hidden=true;$("#tijdlijn").innerHTML=""}
    vrEigen=!t;$("#vrEigen").hidden=!vrEigen;$("#vrVelden").hidden=vrEigen;$("#vrDatum").required=!vrEigen;$("#vrWissel").textContent="Liever zelf je vraag typen";
    if(!t)$("#taak").value=huidig.voorbeeldvraag||"";
  }
  if(vrVolgende!=null){$("#taak").value=vrVolgende;vrVolgende=null;
    if(t&&!vrEigen){vrEigen=true;$("#vrEigen").hidden=false;$("#vrVelden").hidden=true;$("#vrDatum").required=false;$("#vrWissel").textContent="Terug naar het formulier"}}
  $("#taak").classList.add("schrijf");$("#taak").placeholder=t?"":"Typ je vraag. Plak er gerust een stuk tekst bij, zonder echte cliëntgegevens.";
  if(!loopt)$("#startLbl").textContent=`Vraag het de ${huidig.naam}`;
  $("#vrSub").textContent=t?"Vul de datum van het vonnis in. Je krijgt de laatste dag om hoger beroep in te stellen, met het wetsartikel erbij.":huidig.omschrijving||"Typ je vraag. Je ziet wat hij doet en krijgt het antwoord met bronnen.";
  if(!ECHT&&vrSoort!=="gewoon"){vrSoort="gewoon";$$("#vrSoort button").forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.soort==="gewoon")))}
  requestAnimationFrame(groei);
}
function vraagTekst(){const d=$("#vrDatum").value;
  return `Het vonnis is gewezen op ${d?datum(d,false):"een onbekende datum"}${vrSoort==="kg"?" in kort geding":""}. Tot en met welke dag kan hoger beroep worden ingesteld?${$("#vrMail").checked?" Zet ook een korte e-mail aan de cliënt klaar.":""}`}
function vonnisVan(taak){return vrEigen?(datumsIn(taak)[0]||null):($("#vrDatum").value||null)}
$("#vrSoort").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;vrSoort=b.dataset.soort;$$("#vrSoort button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)))});
$("#vrWissel").addEventListener("click",()=>{vrEigen=!vrEigen;if(vrEigen)$("#taak").value=vraagTekst();
  $("#vrEigen").hidden=!vrEigen;$("#vrVelden").hidden=vrEigen;$("#vrDatum").required=!vrEigen;
  $("#vrWissel").textContent=vrEigen?"Terug naar het formulier":"Liever zelf je vraag typen";
  if(vrEigen){$("#taak").classList.add("schrijf");groei();$("#taak").focus()}else $("#vrDatum").focus()});
$("#vraagKaart").addEventListener("submit",e=>{e.preventDefault();if(loopt)return;if(!vrEigen)$("#taak").value=vraagTekst();draai()});
function knopBezig(b){const k=$("#startKnop");k.disabled=b;k.innerHTML=(b?"":ic("play"))+`<span id="startLbl">${b?"Bezig…":"Nog een vraag"}</span>`}
function toonBezig(){
  const u=$("#uitkomst");u.hidden=false;u.className="uitkomst bezig";
  u.innerHTML='<p class="bezig-tekst"><span class="draaier" aria-hidden="true"></span>Hij is bezig met je vraag. Hieronder zie je wat hij doet.</p>';
  const h=$("#hoeKwam");h.hidden=false;h.open=true;$("#hoeSam").textContent="Wat hij doet";
}
function bezigZin(t){const p=$("#uitkomst .bezig-tekst");if(p)p.lastChild.textContent=t}
function toonAntwoord({html="",tekst="",fout="",vonnis=null,laatste=null,prijs=null,acties=0,sec=null,houdOpen=false}){
  const u=$("#uitkomst");u.hidden=false;u.className="uitkomst"+(fout&&!html?" mislukt":"");
  const groot=huidig.termijn&&!fout?(laatste||datumsIn(tekst).find(d=>d!==vonnis)||null):null;
  const voet=[acties?`${acties} ${acties===1?"stap":"stappen"}`:"",sec!=null?`${sec} ${+sec===1?"seconde":"seconden"}`:"",prijs!=null?`kostte ongeveer ${euroTekst(prijs)}`:""].filter(Boolean).join(", ");
  u.innerHTML=(groot?`<div class="uitkomst-kop"><span>Laatste dag om hoger beroep in te stellen</span><b>${datum(groot)}</b></div>`:"")
    +(fout?`<p class="tl-fout">${esc(fout)}</p>`:"")
    +(html?`<div class="uitkomst-tekst">${html}</div>`:"")
    +`<p class="uitkomst-voet">${voet?voet+". ":""}${/controleer/i.test(tekst+html)?"":huidig.termijn?"Controleer de termijn zelf voordat je erop vertrouwt.":"Controleer het antwoord zelf voordat je erop vertrouwt."}</p>`;
  $("#hoeSam").textContent=acties?`Zo kwam hij erop (${acties} ${acties===1?"stap":"stappen"})`:"Zo kwam hij erop";
  $("#hoeKwam").open=houdOpen;
  u.scrollIntoView({block:"nearest",behavior:reduce?"auto":"smooth"});
}

async function draai(){
  if(loopt)return;if(ECHT)return draaiEcht(huidig);if(!huidig.termijn){melding("In de voorbeeldversie werkt alleen de Termijnbewaker");return}loopt=true;const knop=$("#startKnop");knopBezig(true);
  $("#tijdlijn").innerHTML="";$("#leeg").hidden=true;$$(".lusring path").forEach(p=>p.classList.toggle("af",false));ronde=0;parafen=0;$("#cParaaf").textContent="0";berichten=[];$("#logboek").innerHTML="";
  t0=performance.now();clearInterval(klok);klok=setInterval(()=>$("#cTijd").textContent=tijd(),100);toonBezig();
  const taak=$("#taak").value.trim(),mail=termijnAgent().tools.find(t=>t.id==="mail"),metMail=mail.aan&&/e-?mail/i.test(taak);
  const start=vonnisVan(taak)||"2026-10-02",startTxt=datum(start,false);
  log(`start met ${S.model==="online"?"claude-opus-5-5":"EuroLLM 9B via LM Studio (localhost)"}`);push({role:"user",content:taak});

  nieuweRonde();fase("denk");await wacht(600);
  await denk("Het gaat om hoger beroep tegen een vonnis van de rechtbank. Volgens afspraak 3.1 in mijn instructie zoek ik eerst het artikel op dat de termijn regelt.");
  const tu1={type:"tool_use",id:"toolu_01",name:"zoek_wetsartikel",input:{wet:"Rv",artikel:"339",lid:1}};
  push({role:"assistant",content:[tu1]});await wacht(250);fase("doe");log("model vraagt zoek_wetsartikel(Rv, 339, lid 1)");
  item("tool",'<p class="tl-tekst">Zoekt artikel 339 lid 1 Wetboek van Burgerlijke Rechtsvordering op.</p>',tu1,'<span>wetsartikel opzoeken</span>');
  await wacht(850);fase("kijk");
  item("res",`<div class="citaat">“${ART339}”<small>art. 339 lid 1 Rv, via wetten.overheid.nl</small></div>`);
  push({role:"user",content:[{type:"tool_result",tool_use_id:"toolu_01",content:ART339}]});await wacht(650);

  nieuweRonde();fase("denk");await wacht(500);
  await denk(`Drie maanden, te rekenen van ${startTxt}. Dat reken ik niet uit mijn hoofd uit (afspraak 3.2), maar met het rekengereedschap.`);
  const inv={startdatum:start,maanden:3},tu2={type:"tool_use",id:"toolu_02",name:"bereken_termijn",input:inv};
  push({role:"assistant",content:[tu2]});await wacht(250);fase("doe");log(`model vraagt bereken_termijn("${start}", 3)`);
  item("tool",`<p class="tl-tekst">Rekent drie maanden vanaf ${startTxt}.</p>`,tu2,'<span>termijn berekenen</span>');
  await wacht(450);log("de functie berekenTermijn draait nu echt in je browser");
  const uit=S.reken(inv.startdatum,inv.maanden);log("uitkomst: "+JSON.stringify(uit));await wacht(450);fase("kijk");
  item("res",`<div class="citaat" style="font-family:var(--sans);font-size:14.5px">De termijn eindigt op ${datum(uit.einddatum)}.${uit.verlengd?` Dat is geen werkdag; de laatste dag wordt ${datum(uit.laatste_dag)}.`:""}<small>uitkomst van het rekengereedschap</small></div>`);
  push({role:"user",content:[{type:"tool_result",tool_use_id:"toolu_02",content:JSON.stringify(uit)}]});await wacht(650);

  let concept=null;
  if(metMail){
    nieuweRonde();fase("denk");await wacht(500);
    await denk("De termijn staat vast. Er is ook om een e-mail aan de cliënt gevraagd; daarvoor gebruik ik het e-mailgereedschap.");
    const mt={onderwerp:"Termijn hoger beroep in uw zaak tegen Wonen B.V.",tekst:`Geachte heer Bakker,\n\nTegen het vonnis van ${startTxt} kunt u hoger beroep instellen tot en met ${datum(uit.laatste_dag)}. Wilt u mij uiterlijk twee weken daarvoor laten weten of u dat wilt? Dan kan ik de appeldagvaarding op tijd voorbereiden.\n\nMet vriendelijke groet`};
    const tu3={type:"tool_use",id:"toolu_03",name:"maak_concept_email",input:mt};
    push({role:"assistant",content:[tu3]});await wacht(250);log("model vraagt maak_concept_email(…)");
    let mag=mail.zelf;
    if(!mag){
      fase("paraaf");parafen++;$("#cParaaf").textContent=parafen;log("regel: iets klaarzetten na paraaf. wacht op jou");bezigZin("Hij wacht op je paraaf. Kijk hieronder.");
      const li=item("paraaf",`<p class="tl-tekst">Hij wil dit concept in je mailprogramma klaarzetten. Hij verstuurt niets.</p>
        <div class="paraafkaart"><div class="mail"><p class="onderwerp">${esc(mt.onderwerp)}</p>${mt.tekst.split("\n\n").map(p=>`<p>${esc(p)}</p>`).join("")}</div>
        <div class="acties"><button class="knop" data-p="ja">${ic("pen")}Paraferen</button><button class="knop zacht" data-p="nee">Niet nu</button><span>Regel uit Regels: iets klaarzetten na paraaf</span></div></div>`,tu3);
      const t1=performance.now();
      mag=await new Promise(res=>li.querySelectorAll("[data-p]").forEach(b=>b.addEventListener("click",()=>res(b.dataset.p==="ja"),{once:true})));
      t0+=performance.now()-t1;bezigZin("Hij is bezig met je vraag. Hieronder zie je wat hij doet.");const nu=new Date(),uu=String(nu.getHours()).padStart(2,"0")+":"+String(nu.getMinutes()).padStart(2,"0");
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
  item("antw",'<p class="tl-tekst">Het antwoord staat bovenaan.</p>');
  push({role:"assistant",content:[{type:"text",text:"Je cliënt kan uiterlijk op "+datum(uit.laatste_dag)+" hoger beroep instellen. …"}]});
  clearInterval(klok);$("#cTijd").textContent=tijd();loopt=false;knopBezig(false);
  toonAntwoord({laatste:uit.laatste_dag,acties:concept===null?2:3,sec:((performance.now()-t0)/1000).toFixed(0),houdOpen:concept!==null,
    html:`<p>Je cliënt kan uiterlijk op <b>${datum(uit.laatste_dag)}</b> hoger beroep instellen.</p>
    <p>De termijn is drie maanden vanaf de dag van de uitspraak en eindigt op ${datum(uit.einddatum)}.${uit.verlengd?" Omdat dat geen werkdag is, schuift de laatste dag door naar de eerstvolgende werkdag.":""}${concept===true?" Het concept-e-mail aan je cliënt staat klaar.":concept===false?" Ik heb geen e-mail klaargezet, omdat je niet parafeerde.":""}</p>
    <p class="bron">Bronnen: art. 339 lid 1 Rv${uit.verlengd?"; art. 1 lid 1 Algemene termijnenwet":""}.</p>`});
  S.register.unshift({datum:"Vandaag",taak:taak.length>80?taak.slice(0,78)+"…":taak,uitkomst:datum(uit.laatste_dag),opm:concept===true?"Paraaf gegeven":`${ronde} rondes`,
    stappen:["Zocht art. 339 lid 1 Rv op.",`Rekende drie maanden: ${datum(uit.laatste_dag)}.`,...(concept===null?[]:[concept?"Vroeg een paraaf voor de concept-e-mail; je parafeerde.":"Vroeg een paraaf voor de concept-e-mail; je gaf hem niet."]),"Antwoordde met bronnen."]});
  tekenRegister();
}

/* ===== echte agent: Claude via /api/ronde, gereedschap via /api/gereedschap ===== */
let ECHT=false;
const NAAR_ID={zoek_wetsartikel:"wet",bereken_termijn:"termijn",maak_concept_email:"mail",haal_uitspraak:"uitspraken"};
let toegangscode="";try{toegangscode=localStorage.getItem("junior-code")||""}catch(e){}
async function laadStatus(){
  try{const r=await fetch("/api/status",{cache:"no-store"});const j=r.ok?await r.json():null;ECHT=!!(j&&j.sleutel&&j.code)}catch(e){ECHT=false}
  zetModus();
}
function zetModus(){
  document.body.classList.toggle("echt",ECHT);
  $$("[data-modus]").forEach(m=>{m.classList.toggle("echt",ECHT);m.innerHTML=ECHT
    ?`<span class="bol"></span><span><b>Echte agent.</b> Claude denkt mee; wetteksten komen van wetten.overheid.nl en uitspraken van rechtspraak.nl. Gebruik geen echte cliëntgegevens.</span>`
    :`<span class="bol"></span><span><b>Voorbeeld.</b> De stappen zijn nagespeeld en alleen de Termijnbewaker doet iets. Zodra er een API-sleutel is ingesteld, werkt elke agent echt.</span>`});
  if(!ECHT)return;
  S.reken=rekenV4;TOOLS.termijn.tekst="Rekent een termijn uit en schuift de laatste dag door bij een zaterdag, zondag, feestdag of Goede Vrijdag (Algemene termijnenwet).";
  AGENTS.forEach(a=>{const x=a.tools.find(y=>y.id==="termijn");if(x)x.tekst=TOOLS.termijn.tekst});const t=termijnAgent().tools.find(x=>x.id==="termijn");
  t.tekst="Rekent een termijn uit en schuift de laatste dag door bij een zaterdag, zondag, feestdag of Goede Vrijdag (Algemene termijnenwet).";
  testUit=[];S.register=[];$("#pzVoorstel").innerHTML="";$("#pzSub").textContent="Nog niet gedraaid met de echte agent";
  $("#registerVoet").textContent="Taken uit dit venster. Ze worden nog niet bewaard: herlaad je de pagina, dan is het register leeg.";
  tekenMiddelen();tekenTests();tekenRegister();stand();tekenTegels();
}
function vraagCode(){
  const vak=$("#codeVak");vak.hidden=false;$("#codeInput").value="";$("#codeInput").focus();
  return new Promise(res=>{vak.onsubmit=e=>{e.preventDefault();const v=$("#codeInput").value.trim();if(!v)return;toegangscode=v;try{localStorage.setItem("junior-code",v)}catch(x){}vak.hidden=true;res(v)}});
}
async function api(pad,data){
  const r=await fetch(pad,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(data)});
  let j=null;try{j=await r.json()}catch(e){}
  if(!r.ok){const f=new Error((j&&j.uitleg)||`De server gaf fout ${r.status}.`);f.code=j&&j.fout;throw f}
  return j;
}
const contextTekst=()=>`\n\n# Context\nVandaag is het ${datum(vandaag())}. Je werkt in De Junior, een testomgeving voor advocaten. Antwoord in het Nederlands en spreek de advocaat aan met je. Een concept-e-mail verschijnt alleen op het scherm van de advocaat; er wordt niets verstuurd.`;
async function rondeEcht(agent,berichten,tools){
  if(!toegangscode)await vraagCodeHier();
  try{return await api("/api/ronde",{code:toegangscode,system:instructieVan(agent)+contextTekst(),messages:berichten,tools})}
  catch(e){if(e.code==="code"){toegangscode="";try{localStorage.removeItem("junior-code")}catch(x){}melding("De toegangscode klopt niet");await vraagCodeHier();return rondeEcht(agent,berichten,tools)}throw e}
}
async function gereedschapEcht(blok){
  try{const j=await api("/api/gereedschap",{naam:blok.name,input:blok.input});return j.ok?{ok:true,uitkomst:j.uitkomst}:{ok:false,fout:j.fout}}
  catch(e){return {ok:false,fout:e.message}}
}
const toolResultaat=(blok,g)=>({type:"tool_result",tool_use_id:blok.id,content:JSON.stringify(g.ok?g.uitkomst:{fout:g.fout}),...(g.ok?{}:{is_error:true})});
// eenvoudige opmaak van het antwoord: alinea's, opsommingen en **vet**
function opmaak(t){
  const inl=x=>esc(x).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/(https?:\/\/[^\s)<]+)/g,'<a href="$1" target="_blank" rel="noopener">$1</a>');
  return t.trim().split(/\n{2,}/).map(blok=>{const r=blok.split("\n");
    if(r.every(x=>/^\s*[-*•]\s+/.test(x)))return '<p class="opsom">'+r.map(x=>"<span>"+inl(x.replace(/^\s*[-*•]\s+/,""))+"</span>").join("")+"</p>";
    return "<p>"+r.map(inl).join("<br>")+"</p>"}).join("");
}
const MND={januari:1,februari:2,maart:3,april:4,mei:5,juni:6,juli:7,augustus:8,september:9,oktober:10,november:11,december:12};
function datumsIn(t){
  const uit=[];let m;const re=/(\d{1,2})\s+(januari|februari|maart|april|mei|juni|juli|augustus|september|oktober|november|december)\s+(\d{4})|\b(\d{4})-(\d{2})-(\d{2})\b/gi;
  while((m=re.exec(t))){uit.push(m[1]?`${m[3]}-${String(MND[m[2].toLowerCase()]).padStart(2,"0")}-${m[1].padStart(2,"0")}`:`${m[4]}-${m[5]}-${m[6]}`)}
  return uit;
}
function kosten(u){if(!u)return 0;return (u.input_tokens||0)*4e-6+(u.output_tokens||0)*20e-6+(u.cache_read_input_tokens||0)*0.2e-6+(u.cache_creation_input_tokens||0)*5e-6}
function telOp(a,u){if(!u)return a;["input_tokens","output_tokens","cache_read_input_tokens","cache_creation_input_tokens"].forEach(k=>a[k]=(a[k]||0)+(u[k]||0));return a}
const euroTekst=d=>"$ "+d.toFixed(3).replace(".",",");

function toonUitkomst(id,g,blok){
  if(!g.ok)return `<p class="tl-fout">Mislukt: ${esc(g.fout)}</p>`;
  const u=g.uitkomst;
  if(id==="wet"){
    if(!u.gevonden)return `<p class="tl-fout">${esc(u.fout||"Niet gevonden.")}</p>`;
    const kern=u.lid_tekst||u.tekst;
    return `<div class="citaat">“${esc(kern.length>700?kern.slice(0,700)+"…":kern)}”<small>art. ${esc(u.artikel)}${u.lid?" lid "+esc(u.lid):""} ${esc(u.wet)}, geldend sinds ${datum(u.geldend_sinds,false)}, via <a href="${esc(u.bron)}" target="_blank" rel="noopener">wetten.overheid.nl</a></small></div>`;
  }
  if(id==="termijn")return `<div class="citaat" style="font-family:var(--sans);font-size:14.5px">De termijn eindigt op ${datum(u.einddatum)}.${u.verlengd?` Dat is geen werkdag (${u.overgeslagen.map(o=>esc(o.reden)).join(", ")}); de laatste dag wordt ${datum(u.laatste_dag)}.`:""}<small>${esc(u.toelichting)}</small></div>`;
  if(id==="uitspraken"){
    if(!u.gevonden)return `<p class="tl-fout">${esc(u.fout||"Niet gevonden.")}</p>`;
    return `<div class="citaat" style="font-family:var(--sans);font-size:14.5px"><b>${esc(u.ecli)}</b>, ${esc(u.instantie||"")}, ${esc(u.datum||"")}<br>${esc((u.inhoudsindicatie||"").slice(0,400))}<small><a href="${esc(u.bron)}" target="_blank" rel="noopener">rechtspraak.nl</a></small></div>`;
  }
  return `<pre class="def">${esc(JSON.stringify(u,null,2))}</pre>`;
}
const TOOLKOP={wet:"wetsartikel opzoeken",termijn:"termijn berekenen",mail:"e-mail opstellen",uitspraken:"uitspraak ophalen"};
function toolZin(id,inp){
  if(id==="wet")return `Zoekt artikel ${esc(inp.artikel||"")}${inp.lid?" lid "+esc(inp.lid):""} ${esc(inp.wet||"")} op.`;
  if(id==="termijn")return `Rekent ${[inp.maanden&&inp.maanden+" maanden",inp.weken&&inp.weken+" weken",inp.dagen&&inp.dagen+" dagen"].filter(Boolean).join(" en ")||"de termijn"} vanaf ${/^\d{4}-\d{2}-\d{2}$/.test(inp.startdatum||"")?datum(inp.startdatum,false):esc(inp.startdatum||"?")}.`;
  if(id==="uitspraken")return `Haalt ${esc(inp.ecli||"een uitspraak")} op.`;
  return "Gebruikt gereedschap.";
}
async function vraagParaafEcht(id,blok){
  fase("paraaf");parafen++;$("#cParaaf").textContent=parafen;log("regel: na paraaf. wacht op jou");bezigZin("Hij wacht op je paraaf. Kijk hieronder.");
  const inp=blok.input||{};
  const inhoud=id==="mail"?`<p class="tl-tekst">Hij wil dit concept klaarzetten. Hij verstuurt niets.</p><div class="paraafkaart"><div class="mail">${inp.aan?`<p class="l2">Aan: ${esc(inp.aan)}</p>`:""}<p class="onderwerp">${esc(inp.onderwerp||"")}</p>${String(inp.tekst||"").split(/\n{2,}/).map(p=>`<p>${esc(p).replace(/\n/g,"<br>")}</p>`).join("")}</div>`
    :`<p class="tl-tekst">${toolZin(id,inp)} Dat mag pas na je paraaf.</p><div class="paraafkaart">`;
  const li=item("paraaf",inhoud+`<div class="acties"><button class="knop" data-p="ja">${ic("pen")}Paraferen</button><button class="knop zacht" data-p="nee">Niet nu</button><span>Regel uit Regels: ${id==="mail"?"iets klaarzetten":"opzoeken en rekenen"} na paraaf</span></div></div>`,blok);
  const t1=performance.now();
  const mag=await new Promise(res=>li.querySelectorAll("[data-p]").forEach(b=>b.addEventListener("click",()=>res(b.dataset.p==="ja"),{once:true})));
  t0+=performance.now()-t1;bezigZin("Hij is bezig met je vraag. Hieronder zie je wat hij doet.");const nu=new Date(),uu=String(nu.getHours()).padStart(2,"0")+":"+String(nu.getMinutes()).padStart(2,"0");
  li.querySelector(".paraafkaart .acties").innerHTML=mag?`<span class="getekend" style="margin:0">Geparafeerd door jou, ${uu}</span>`:`<span style="margin:0;color:var(--label2)">Niet geparafeerd, ${uu}</span>`;
  log(mag?"paraaf gegeven":"geen paraaf");return mag;
}

async function draaiEcht(agent=huidig){
  loopt=true;knopBezig(true);
  $("#tijdlijn").innerHTML="";$("#leeg").hidden=true;$$(".lusring path").forEach(p=>p.classList.remove("af","aan","wacht"));ronde=0;parafen=0;$("#cParaaf").textContent="0";berichten=[];$("#logboek").innerHTML="";
  t0=performance.now();clearInterval(klok);klok=setInterval(()=>$("#cTijd").textContent=tijd(),100);toonBezig();
  const taak=$("#taak").value.trim(),tools=agent.tools.filter(t=>t.aan),ids=tools.map(t=>t.id),stappen=[],verbruik={};let laatsteDag=null;
  if(S.model!=="online")melding("Het lokale model draait alleen op je eigen laptop. Deze test gebruikt Claude.");
  log("start met claude-opus-5-5 (echt)");push({role:"user",content:taak});
  let klaar=false,antwoord="",foutTekst="";
  try{
    while(ronde<S.maxStap){
      nieuweRonde();fase("denk");
      const dli=item("denk",'<p class="tl-tekst denkt typer">Denkt na…</p>');
      const res=await rondeEcht(agent,berichten,ids);telOp(verbruik,res.usage);
      log(`antwoord in ${(res.ms/1000).toFixed(1).replace(".",",")} s, stop_reason "${res.stop_reason}"`);
      const denken=res.content.filter(b=>b.type==="thinking"&&b.thinking).map(b=>b.thinking).join("\n\n");
      const teksten=res.content.filter(b=>b.type==="text").map(b=>b.text).join("\n\n");
      const p=dli.querySelector(".denkt");p.classList.remove("typer");
      const zichtbaar=denken||(res.stop_reason==="tool_use"?teksten:"");
      p.classList.add("denk-vol");p.textContent=zichtbaar||(res.stop_reason==="tool_use"?"Kiest de volgende stap.":"Heeft genoeg en schrijft het antwoord.");
      push({role:"assistant",content:res.content});
      if(res.stop_reason!=="tool_use"){
        if(res.stop_reason==="refusal")foutTekst="Het taalmodel weigerde deze taak.";
        else if(res.stop_reason==="max_tokens")foutTekst="Het antwoord werd te lang en is afgebroken.";
        antwoord=teksten;klaar=true;break;
      }
      const resultaten=[];
      for(const blok of res.content.filter(b=>b.type==="tool_use")){
        const id=NAAR_ID[blok.name],tool=tools.find(t=>t.id===id);fase("doe");log(`model vraagt ${blok.name}(${JSON.stringify(blok.input)})`);
        if(!tool){resultaten.push(toolResultaat(blok,{ok:false,fout:"Dit gereedschap staat uit."}));continue}
        if(!tool.zelf&&!(await vraagParaafEcht(id,blok))){fase("kijk");item("res",'<p class="tl-tekst">Geen paraaf. Hij gaat verder zonder.</p>');
          resultaten.push(toolResultaat(blok,{ok:false,fout:"De advocaat gaf geen paraaf."}));stappen.push(`Vroeg een paraaf voor ${TOOLKOP[id]}; je gaf hem niet.`);continue}
        if(id==="mail"){fase("doe");item("tool",'<p class="tl-tekst">Zet het concept klaar.</p>',blok,'<span>e-mail opstellen</span>');fase("kijk");
          item("res",'<p class="tl-tekst">Het concept staat hierboven. Er is niets verzonden.</p>');
          resultaten.push(toolResultaat(blok,{ok:true,uitkomst:{klaargezet:true,verzonden:false}}));stappen.push(tool.zelf?"Zette een concept-e-mail klaar.":"Vroeg een paraaf voor de concept-e-mail; je parafeerde.");continue}
        fase("doe");item("tool",`<p class="tl-tekst">${toolZin(id,blok.input||{})}</p>`,blok,`<span>${TOOLKOP[id]}</span>`);
        const g=await gereedschapEcht(blok);fase("kijk");log("uitkomst: "+JSON.stringify(g.ok?g.uitkomst:g.fout).slice(0,300));
        item("res",toonUitkomst(id,g,blok));resultaten.push(toolResultaat(blok,g));if(id==="termijn"&&g.ok&&g.uitkomst.laatste_dag)laatsteDag=g.uitkomst.laatste_dag;
        stappen.push(id==="wet"?(g.ok&&g.uitkomst.gevonden?`Zocht art. ${g.uitkomst.artikel}${g.uitkomst.lid?" lid "+g.uitkomst.lid:""} ${g.uitkomst.wet} op.`:`Zocht een artikel op; niet gevonden.`)
          :id==="termijn"?(g.ok?`Rekende: laatste dag ${datum(g.uitkomst.laatste_dag)}.`:"Rekenen mislukte.")
          :id==="uitspraken"?(g.ok&&g.uitkomst.gevonden?`Haalde ${g.uitkomst.ecli} op.`:"Een uitspraak werd niet gevonden."):"Gebruikte gereedschap.");
      }
      push({role:"user",content:resultaten});
    }
    if(!klaar)foutTekst=`Hij stopte na ${S.maxStap} rondes, het maximum dat je bij Regels instelde.`;
  }catch(e){foutTekst=e.message}
  fase("klaar");$$(".lusring path").forEach(p=>{p.classList.remove("aan","wacht");p.classList.add("af")});
  const prijs=kosten(verbruik);
  if(antwoord)item("antw",'<p class="tl-tekst">Het antwoord staat bovenaan.</p>');
  if(foutTekst){const li=item("antw",`<p class="tl-fout">${esc(foutTekst)}</p>`);li.querySelector("b").textContent="Gestopt"}
  log(`klaar. verbruik: ${JSON.stringify(verbruik)}`);
  clearInterval(klok);$("#cTijd").textContent=tijd();loopt=false;knopBezig(false);
  toonAntwoord({tekst:antwoord,fout:foutTekst,vonnis:vonnisVan(taak),laatste:antwoord?laatsteDag:null,prijs:antwoord?prijs:null,acties:stappen.length,sec:((performance.now()-t0)/1000).toFixed(0),houdOpen:parafen>0,
    html:antwoord?opmaak(antwoord)+`<p class="verbruik tech">${(verbruik.input_tokens||0)+(verbruik.cache_read_input_tokens||0)+(verbruik.cache_creation_input_tokens||0)} tokens gelezen, ${verbruik.output_tokens||0} geschreven, ongeveer ${euroTekst(prijs)} (prijzen van Anthropic voor Opus 5.5)</p>`:""});
  if(antwoord)toonOordeel(agent,taak,antwoord);
  const d=agent.termijn?(laatsteDag||datumsIn(antwoord)[0]):null,kortAntw=antwoord.replace(/[*#]/g,"").replace(/\s+/g," ").trim();
  regVan(agent).unshift({datum:"Vandaag",taak:taak.length>80?taak.slice(0,78)+"…":taak,uitkomst:d?datum(d):(foutTekst?"geen antwoord":esc(kortAntw.length>90?kortAntw.slice(0,88)+"…":kortAntw)),opm:foutTekst?"Gestopt":parafen?"Paraaf gevraagd":`${stappen.length} ${stappen.length===1?"stap":"stappen"}`,fout:!!foutTekst,
    stappen:[...stappen,foutTekst?foutTekst:"Antwoordde."]});
  tekenRegister();
}

/* ===== nieuwe agent maken: beschrijven, vragen, uitproberen ===== */
const KOPPEN={rol:"Rol",taak:"Taak",werkwijze:"Werkwijze",grenzen:"Grenzen",antwoord:"Antwoord"};
function onderdelenVan(a){const o={};Object.entries(KOPPEN).forEach(([k,kop])=>{const x=a.artikelen.find(y=>y.kop.toLowerCase()===kop.toLowerCase());o[k]=x?x.leden.filter(Boolean):[]});return o}
function artikelenVan(o){return Object.entries(KOPPEN).map(([k,kop])=>ART(kop,...(Array.isArray(o[k])?o[k]:[]).filter(Boolean)))}
const BRON={wet:"wetten.overheid.nl",uitspraken:"rechtspraak.nl",termijn:"rekent termijnen uit",mail:"zet concept-e-mails klaar"};
function werkkaartHtml(a){
  const w=a.werkkaart||{},aan=a.tools.filter(t=>t.aan).map(t=>BRON[t.id]).filter(Boolean);
  return `<div class="werkkaart"><div class="wk-kop"><span class="ikoon ${a.kleur}">${ic(a.svg)}</span><div><b>${esc(a.naam)}</b><span>${esc(a.omschrijving||"")}</span></div></div>
    <dl class="wk-rijen">
      <div><dt>Jij geeft</dt><dd>${esc(w.jij_geeft||"Je vraag")}</dd></div>
      <div><dt>Hij doet</dt><dd><ol>${(w.hij_doet||[]).map(x=>`<li>${esc(x)}</li>`).join("")}</ol></dd></div>
      <div><dt>Jij krijgt</dt><dd>${esc(w.jij_krijgt||"Een antwoord met bronnen")}</dd></div>
      <div><dt>Hij wacht op jou</dt><dd>${esc(w.wacht_op_jou||"Voordat hij iets klaarzet")}. Versturen doet hij nooit.</dd></div>
      ${aan.length?`<div><dt>Hij gebruikt</dt><dd>${esc(aan.join(", "))}</dd></div>`:""}
    </dl>${a.kanNogNiet?`<p class="wk-let">${ic("info")}<span><b>Nog niet mogelijk.</b> ${esc(a.kanNogNiet)}</span></p>`:""}</div>`;
}
function agentVanSpec(sp,tekst){
  const a={id:"a"+Date.now().toString(36),termijn:false,naam:sp.naam||"Nieuwe agent",omschrijving:sp.omschrijving||"",kort:sp.kort||"",kleur:sp.kleur||"i-paars",svg:IC[sp.icoon]?sp.icoon:"persoon",
    artikelen:artikelenVan(sp.onderdelen||{}),versie:1,publiek:null,herkomst:null,beschrijving:tekst,
    werkkaart:sp.werkkaart||null,voorbeeldvraag:sp.voorbeeldvraag||"",kanNogNiet:sp.kan_nog_niet||"",proefzaken:[],register:[],
    tools:ECHT_TOOLS.map(id=>maakTool(id,(sp.gereedschap||[]).includes(id),id!=="mail"))};
  AGENTS.push(a);bewaar();return a;
}
async function bouwApi(fase,data){
  if(!toegangscode)await vraagCodeHier();
  try{return (await api("/api/bouw",{code:toegangscode,fase,...data})).uitkomst}
  catch(e){if(e.code==="code"){toegangscode="";try{localStorage.removeItem("junior-code")}catch(x){}melding("De toegangscode klopt niet");await vraagCodeHier();return bouwApi(fase,data)}throw e}
}
// zonder API-sleutel: vaste vragen en een sjabloon, zodat de route te zien is
function lokaleVragen(t){return {begrip:"Je wilt een agent die dit voor je doet: "+t.replace(/[.!?]+$/,"")+".",opmerking:"",vragen:[
  {vraag:"Wat geef je hem mee als je hem iets vraagt?",opties:["Een datum","Een stuk tekst dat ik plak","Een wetsartikel of ECLI-nummer","Alleen een vraag"],meerdere:true},
  {vraag:"Wat wil je terugkrijgen?",opties:["Eén datum of uitkomst","Een lijst met wat niet klopt","Een kort overzicht met bronnen"],meerdere:false},
  {vraag:"Moet hij ook iets voor je klaarzetten?",opties:["Nee","Een concept-e-mail aan de cliënt"],meerdere:false}]}}
function lokaleSpec(t,antw){const m=opzetVan(t),on=onderdelenVan({artikelen:m.artikelen});
  return {naam:m.naam,kort:m.kort,omschrijving:m.omschrijving,icoon:m.svg,kleur:m.kleur,onderdelen:on,gereedschap:m.tools.filter(x=>ECHT_TOOLS.includes(x)),
    werkkaart:{jij_geeft:(antw[0]&&antw[0].antwoord)||"Je vraag",hij_doet:on.werkwijze.slice(0,3),jij_krijgt:(antw[1]&&antw[1].antwoord)||on.antwoord[0]||"Een antwoord met bronnen",wacht_op_jou:"Voordat hij iets klaarzet"},
    voorbeeldvraag:"",kan_nog_niet:"Dit is de voorbeeldversie: de agent is uit een sjabloon gemaakt. Met een API-sleutel maakt De Junior hem echt."}}

let mk={tekst:"",fase:"begin",bezig:false,antw:[]};
function begin(tekst){mk={tekst,fase:"begin",bezig:false,antw:[]};$("#mkVragen").hidden=true;$("#mkKlaar").hidden=true;
  if(location.hash==="#maken")tekenMaken();else location.hash="maken";stapVragen()}
function zetMaakStap(){const n=mk.fase==="begin"?1:mk.fase.startsWith("vragen")?2:3;$$("#maakStappen li").forEach(li=>{const s=+li.dataset.s;li.className=s<n?"klaar":s===n?"aan":""});
  // Afgeronde stappen klappen in tot een korte samenvatting; zolang de agent nog niet klaar is, kun je ze wijzigen.
  $("#mkTekstSamen").textContent=mk.tekst;$("#mkBeschrijf").classList.toggle("dicht",n>1);$("#mkVragen").classList.toggle("dicht",n>2);
  $("#mkAntwSamen").innerHTML=mk.antw.length?`<dl>${mk.antw.map(x=>`<dt>${esc(x.vraag)}</dt><dd>${esc(x.antwoord)}</dd>`).join("")}</dl>`:'<p>Je sloeg de vragen over.</p>';
  $$("[data-mk-wijzig]").forEach(b=>b.hidden=mk.bezig||mk.fase==="klaar")}
document.addEventListener("click",e=>{const b=e.target.closest("[data-mk-wijzig]");if(!b||mk.bezig)return;
  if(b.dataset.mkWijzig==="1"){mk.fase="begin";$("#mkVragen").hidden=true;$("#mkKlaar").hidden=true;zetMaakStap();const t=$("#mkTekst");t.focus();t.setSelectionRange(t.value.length,t.value.length);requestAnimationFrame(groei)}
  else{mk.fase="vragen";$("#mkKlaar").hidden=true;zetMaakStap()}});
function tekenMaken(){if(document.activeElement!==$("#mkTekst"))$("#mkTekst").value=mk.tekst;$("#mkTekst").classList.add("schrijf");zetMaakStap();requestAnimationFrame(groei)}
const wachtCode='<p class="l2">Vul hierboven eerst de toegangscode in. Daarna gaat De Junior verder.</p>';
const laadZin=t=>`<p class="bezig-tekst"><span class="draaier" aria-hidden="true"></span>${t}</p>`;
const foutBlok=(t,wat)=>`<p class="tl-fout">${esc(t)}</p><div class="acties"><button type="button" class="knop klein" data-mk-opnieuw="${wat}">Probeer opnieuw</button></div>`;
$("#mkBeschrijf").addEventListener("submit",e=>{e.preventDefault();const v=$("#mkTekst").value.trim();if(!v){$("#mkTekst").focus();melding("Vertel eerst kort wat je wilt uitbesteden");return}mk.tekst=v;stapVragen()});
$("#mkTekst").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();$("#mkBeschrijf").requestSubmit()}});
document.addEventListener("click",e=>{const b=e.target.closest("[data-mk-opnieuw]");if(!b)return;if(b.dataset.mkOpnieuw==="vragen")stapVragen();else stapMaak(mk.antw)});
async function stapVragen(){
  if(mk.bezig||!mk.tekst)return;mk.bezig=true;mk.fase="vragen-laden";zetMaakStap();
  $("#mkKlaar").hidden=true;const box=$("#mkVragen");box.hidden=false;
  $("#mkVragenInh").innerHTML=laadZin("De Junior leest je beschrijving en bedenkt een paar vragen…");
  requestAnimationFrame(()=>box.scrollIntoView({block:"nearest",behavior:reduce?"auto":"smooth"}));
  try{if(ECHT&&!toegangscode){$("#mkVragenInh").innerHTML=wachtCode;await vraagCodeHier();$("#mkVragenInh").innerHTML=laadZin("De Junior leest je beschrijving en bedenkt een paar vragen…")}
    const r=ECHT?await bouwApi("vragen",{beschrijving:mk.tekst}):(await wacht(700),lokaleVragen(mk.tekst));mk.fase="vragen";toonMaakVragen(r)}
  catch(e){mk.fase="begin";$("#mkVragenInh").innerHTML=foutBlok(e.message,"vragen")}
  finally{mk.bezig=false;zetMaakStap()}
}
function toonMaakVragen(r){
  const vr=(r.vragen||[]).slice(0,4);
  $("#mkVragenInh").innerHTML=`<p class="mk-begrip">${esc(r.begrip||"")}</p>${r.opmerking?`<p class="wk-let">${ic("info")}<span>${esc(r.opmerking)}</span></p>`:""}
    <form id="mkVragenForm">${vr.map((q,i)=>`<fieldset class="mk-vraag" data-q="${i}"><legend>${esc(q.vraag)}</legend><div class="groep">
      ${(q.opties||[]).map(o=>`<label class="rij keus"><input type="${q.meerdere?"checkbox":"radio"}" name="q${i}" value="${esc(o)}"><span class="tekst">${esc(o)}</span></label>`).join("")}
      <label class="rij keus anders"><span class="tekst l2">Anders</span><input type="text" name="a${i}" placeholder="Typ je eigen antwoord" autocomplete="off"></label></div>
      ${q.meerdere?'<p class="groep-voet">Je mag er meer aanvinken.</p>':""}</fieldset>`).join("")}
    <div class="acties"><span class="l2 klein">Twijfel je? Sla een vraag gerust over.</span><button class="knop" type="submit">Maak mijn agent</button></div></form>`;
  $("#mkVragenForm").addEventListener("submit",e=>{e.preventDefault();const f=e.target;
    const antw=vr.map((q,i)=>{const gekozen=[...f.querySelectorAll(`[name="q${i}"]:checked`)].map(x=>x.value),eigen=f.querySelector(`[name="a${i}"]`).value.trim();
      return {vraag:q.vraag,antwoord:[...gekozen,eigen].filter(Boolean).join("; ")}}).filter(x=>x.antwoord);
    stapMaak(antw)});
}
async function stapMaak(antw){
  if(mk.bezig)return;mk.bezig=true;mk.antw=antw;mk.fase="maak-laden";zetMaakStap();
  const box=$("#mkKlaar");box.hidden=false;$("#mkKlaarKop").textContent="Je agent wordt gemaakt";
  $("#mkKlaarInh").innerHTML=laadZin("De Junior schrijft de instructie en kiest wat hij mag opzoeken. Dit duurt meestal 15 tot 30 seconden.");
  requestAnimationFrame(()=>box.scrollIntoView({block:"nearest",behavior:reduce?"auto":"smooth"}));
  try{
    if(ECHT&&!toegangscode){const vorige=$("#mkKlaarInh").innerHTML;$("#mkKlaarInh").innerHTML=wachtCode;await vraagCodeHier();$("#mkKlaarInh").innerHTML=vorige}
    const sp=ECHT?await bouwApi("maak",{beschrijving:mk.tekst,antwoorden:antw}):(await wacht(900),lokaleSpec(mk.tekst,antw));
    const a=agentVanSpec(sp,mk.tekst);mk.fase="klaar";huidig=a;tekenAgent();
    $("#mkKlaarKop").textContent="Je agent staat klaar";
    $("#mkKlaarInh").innerHTML=werkkaartHtml(a)+`<div class="acties"><a class="platknop" href="#instructie">Bekijk wat hij precies meekrijgt</a><a class="knop" href="#vragen">${ic("play")}Probeer hem uit</a></div>`;
    melding(`${a.naam} staat onder Je agents`);
  }catch(e){mk.fase="vragen";$("#mkKlaarInh").innerHTML=foutBlok(e.message,"maak")}
  finally{mk.bezig=false;zetMaakStap()}
}

/* ===== na een antwoord: klopt het? zo niet, in één zin verbeteren ===== */
function toonOordeel(agent,taak,antwoord){
  const d=document.createElement("div");d.className="oordeel";$("#uitkomst").appendChild(d);
  const vraagRij=()=>{d.innerHTML=`<span>Klopt dit antwoord?</span><div class="oordeel-knoppen"><button type="button" class="knop klein zacht" data-oo="ja">Ja</button><button type="button" class="knop klein zacht" data-oo="nee">Nee, het moet anders</button></div>`;d.className="oordeel"};
  vraagRij();
  d.addEventListener("click",e=>{const b=e.target.closest("[data-oo]");if(!b)return;const w=b.dataset.oo;
    if(w==="ja"){d.innerHTML='<p class="oordeel-ok">Fijn. Dan blijft hij zo.</p>';return}
    if(w==="terug")return vraagRij();
    if(w==="opnieuw"){vrVolgende=taak;tekenVraag();$("#vraagKaart").requestSubmit();return}
    if(w==="nee"){d.className="oordeel open";d.innerHTML=`<form class="verbeter"><label for="vbTekst">Wat moet er anders? Zeg het zoals je het een stagiair zou zeggen.</label>
      <textarea id="vbTekst" class="schrijf" rows="2" placeholder="Bijvoorbeeld: noem ook tot wanneer cassatie kan"></textarea>
      <div class="acties"><button type="button" class="platknop" data-oo="terug">Annuleer</button><button class="knop klein" type="submit">Pas de agent aan</button></div></form>`;$("#vbTekst").focus()}
  });
  d.addEventListener("submit",async e=>{e.preventDefault();const fb=$("#vbTekst").value.trim();if(!fb){$("#vbTekst").focus();return}
    d.innerHTML=laadZin("De Junior past je agent aan…");
    try{
      const r=ECHT?await bouwApi("verbeter",{naam:agent.naam,onderdelen:onderdelenVan(agent),vraag:taak,antwoord,feedback:fb})
        :{onderdelen:onderdelenVan(agent),wat_veranderd:"In de voorbeeldversie past De Junior de agent nog niet echt aan.",proefzaak:{vraag:taak.slice(0,140),goed:fb}};
      if(ECHT){agent.artikelen=artikelenVan(r.onderdelen);agent.versie=(agent.versie||1)+1}
      (agent.proefzaken||(agent.proefzaken=[])).unshift({vraag:r.proefzaak.vraag,volledig:taak,goed:r.proefzaak.goed,datum:vandaag(),versie:agent.versie});
      bewaar();tekenAgent();
      d.innerHTML=`<p class="oordeel-ok"><b>${esc(r.wat_veranderd)}</b></p><p class="l2 klein">De vraag staat nu als proefzaak bij Klopt het. Dit is versie ${agent.versie} van ${esc(agent.naam)}.</p>
        <div class="acties"><a class="platknop" href="#instructie">Bekijk de instructie</a><button type="button" class="knop klein" data-oo="opnieuw">${ic("play")}Stel dezelfde vraag opnieuw</button></div>`;
    }catch(x){d.innerHTML=`<p class="tl-fout">${esc(x.message)}</p><div class="acties"><button type="button" class="platknop" data-oo="nee">Probeer opnieuw</button></div>`}
  });
}

/* ===== proefzaken uit eigen vragen ===== */
function tekenControle(){
  const lijst=huidig.proefzaken||[];
  $("#czBlok").hidden=!!huidig.termijn&&!lijst.length;
  $("#czKop").textContent=huidig.termijn?"Proefzaken uit je eigen vragen":"Je proefzaken";
  $("#czLijst").innerHTML=lijst.length?lijst.map((z,i)=>`<div class="rij cz"><span class="tekst">${esc(z.vraag)}<small>Goed antwoord: ${esc(z.goed)}</small></span><button class="knop klein zacht" type="button" data-cz="${i}">Stel opnieuw</button></div>`).join("")
    :'<div class="rij"><span class="tekst l2">Nog geen proefzaken. Stel hem een vraag. Zeg je dat het antwoord anders moet, dan komt die vraag hier te staan.</span></div>';
}
$("#czLijst").addEventListener("click",e=>{const b=e.target.closest("[data-cz]");if(!b)return;const z=huidig.proefzaken[+b.dataset.cz];vrVolgende=z.volledig||z.vraag;location.hash="vragen"});

// Een proefzaak: dezelfde lus, zonder scherm, zonder e-mail. Het eerste datum-antwoord telt.
async function proefzaakEcht(t){
  const agent=termijnAgent(),ids=agent.tools.filter(x=>x.aan&&x.id!=="mail").map(x=>x.id),verbruik={};
  const taak=`Het vonnis is gewezen op ${datum(t.vonnis,false)}. Tot en met welke dag kan hoger beroep worden ingesteld?`;
  const msgs=[{role:"user",content:taak}];
  for(let r=0;r<S.maxStap;r++){
    const res=await rondeEcht(agent,msgs,ids);telOp(verbruik,res.usage);msgs.push({role:"assistant",content:res.content});
    if(res.stop_reason!=="tool_use"){
      const tekst=res.content.filter(b=>b.type==="text").map(b=>b.text).join("\n\n");
      const d=datumsIn(tekst).find(x=>x!==t.vonnis)||null;
      return {uitkomst:d,ok:d===t.verwacht,antwoord:tekst,kosten:kosten(verbruik)};
    }
    const resultaten=[];
    for(const blok of res.content.filter(b=>b.type==="tool_use")){
      if(NAAR_ID[blok.name]==="mail"||!ids.includes(NAAR_ID[blok.name])){resultaten.push(toolResultaat(blok,{ok:false,fout:"Niet beschikbaar tijdens een proefzaak."}));continue}
      resultaten.push(toolResultaat(blok,await gereedschapEcht(blok)));
    }
    msgs.push({role:"user",content:resultaten});
  }
  return {uitkomst:null,ok:false,antwoord:`Geen antwoord binnen ${S.maxStap} rondes.`,kosten:kosten(verbruik)};
}
let pzBezig=new Set();
async function testAllesEcht(){
  const k=$("#testKnop");k.disabled=true;k.textContent="Bezig…";testUit=[];let kost=0;
  if(!toegangscode){await vraagCodeHier()}
  const rij=[...S.tests.keys()];
  async function werker(){while(rij.length){const i=rij.shift();pzBezig.add(i);tekenTests();
    try{testUit[i]=await proefzaakEcht(S.tests[i]);kost+=testUit[i].kosten}catch(e){testUit[i]={uitkomst:null,ok:false,fout:e.message}}
    pzBezig.delete(i);tekenTests();stand()}}
  await Promise.all([werker(),werker()]);
  k.disabled=false;k.textContent="Draai alle proefzaken";
  const g=testUit.filter(u=>u&&u.ok).length;$("#pzSub").textContent=`Zojuist gedraaid met Claude, ongeveer ${euroTekst(kost)}`;stand();
  melding(`${g} van ${S.tests.length} proefzaken goed`);
}
// de code wordt gevraagd op het scherm waar je bent
// Het scherm uit het adres halen: direct na een klik op "Maak mijn agent" is het adres al #maken,
// maar is het scherm nog niet gewisseld. Anders belandt het codevak op een verborgen scherm en wacht de pagina eindeloos.
function vraagCodeHier(){const vak=$("#codeVak");const h=decodeURIComponent(location.hash.slice(1));const scherm=ALLE.includes(h)?h:huidigScherm;const sec=$(`[data-view="${scherm}"]`);const plek=sec&&sec.querySelector("[data-codeplek]");const m=sec&&sec.querySelector("[data-modus]");if(plek)plek.after(vak);else if(m)m.after(vak);const p=vraagCode();setTimeout(()=>{$("#codeInput").focus();vak.scrollIntoView({block:"nearest"})},80);return p}

/* ===== register ===== */
const regVan=a=>a.termijn?S.register:(a.register||(a.register=[]));
function tekenRegister(){
  const reg=regVan(huidig);
  if(!reg.length){$("#register").innerHTML='<div class="rij"><span class="tekst l2">Nog geen vragen. Stel hem een vraag bij Vraag stellen.</span></div>';return}
  $("#register").innerHTML=reg.map(r=>`<details><summary><span class="datum">${r.datum}</span><span class="tekst" style="flex:1;min-width:0">${esc(r.taak)}<small class="l2" style="display:block;font-size:13px">Antwoord: ${r.uitkomst}</small></span><span class="waarde" style="color:${r.fout?"var(--rood)":"var(--label2)"};font-size:13px">${r.opm}</span>${ic("chev","chev")}</summary>
    <ol>${r.stappen.map(s=>`<li>${esc(s)}</li>`).join("")}</ol></details>`).join("");
  $$("#register .chev").forEach(c=>c.style.color="var(--label3)");
}

/* ===== delen ===== */
$("#dGebied").innerHTML=GEBIEDEN.map(g=>`<option>${g}</option>`).join("");
function proefTekst(a){if(!a.termijn)return "nog geen proefzaken";const g=testUit.filter(u=>u&&u.ok).length;return `${g} van ${S.tests.length} proefzaken goed`}
function biebKaart(b,opts={}){
  const p=b.proef?`${b.proef[0]} van ${b.proef[1]} proefzaken goed`:"nog geen proefzaken";
  const vol=b.proef&&b.proef[0]===b.proef[1];
  return `<article class="bieb-kaart${opts.voorbeeld?" voorbeeld":""}" data-bieb="${b.id}">
    <div class="bk-kop"><span class="ikoon ${b.kleur}">${ic(b.svg)}</span><div class="bk-titel"><b>${esc(b.naam)}</b><span>${esc(wie(b))}${b.eigen?' <em class="van-jou">van jou</em>':""}</span></div></div>
    <p class="bk-tekst">${esc(b.omschrijving)}</p>
    <div class="bk-voet"><span class="label-gebied">${esc(b.gebied)}</span><span class="bk-proef${vol?" vol":""}">${ic(vol?"vinkje":"vink")}${p}</span>
      <span class="bk-acties">${opts.voorbeeld?`<span class="hartknop stil">${ic("hart")}<span>0</span></span>`:`${b.eigen?`<span class="hartknop stil" title="Je kunt je eigen agent niet waarderen">${ic("hart")}<span>${likes(b)}</span></span>`:`<button type="button" class="hartknop" data-like="${b.id}" aria-pressed="${!!OPS.likes[b.id]}" aria-label="Waardeer ${esc(b.naam)}">${ic("hart")}<span>${likes(b)}</span></button>`}
      <a class="knop klein zacht" href="#gedeeld:${b.id}">Bekijk</a>`}</span></div></article>`;
}
function tekenDelen(){
  const a=huidig,f=$("#delenForm");
  if(a.publiek){
    f.hidden=true;
    $("#delenStatus").innerHTML=`<div class="voorstel klaar gedeeld-status">${ic("wereld")}<div><p><b>${esc(a.naam)} staat in de Bibliotheek</b> sinds ${datum(a.publiek.datum,false)}. Andere advocaten kunnen hem nu bekijken, waarderen en overnemen.</p>
      <p class="l2" style="margin-top:6px">Waarderingen: 0 · Overgenomen: 0 keer · Rechtsgebied: ${esc(a.publiek.gebied)}</p>
      <div class="acties"><a class="knop klein" href="#gedeeld:eigen-${a.id}">Bekijk in de Bibliotheek</a><button class="platknop" type="button" id="dIntrekken">Uit de Bibliotheek halen</button></div></div></div>`;
    $("#dIntrekken").addEventListener("click",()=>{a.publiek=null;bewaar();tekenNav();tekenOverzicht();tekenDelen();volgendeStap("delen");melding("Niet meer gedeeld")});
    return;
  }
  $("#delenStatus").innerHTML="";f.hidden=false;
  $("#dNaam").value=a.naam;$("#dOmschr").value=a.omschrijving;$("#dCheck").checked=false;$("#dKnop").disabled=true;
  if(a.herkomst)$("#dGebied").value=a.herkomst.gebied||GEBIEDEN[0];else if(a.termijn)$("#dGebied").value="Civiel procesrecht";
  voorbeeldDelen();
}
function voorbeeldDelen(){
  const a=huidig;
  $("#delenVoorbeeld").innerHTML=biebKaart({id:"voorbeeld",naam:$("#dNaam").value||a.naam,auteur:"Jij",plaats:"",gebied:$("#dGebied").value,omschrijving:$("#dOmschr").value||a.omschrijving,
    kleur:a.kleur,svg:a.svg,proef:a.termijn?[testUit.filter(u=>u&&u.ok).length,S.tests.length]:null},{voorbeeld:true});
}
["#dNaam","#dOmschr","#dGebied"].forEach(s=>$(s).addEventListener("input",voorbeeldDelen));
$("#dCheck").addEventListener("change",e=>$("#dKnop").disabled=!e.target.checked);
$("#delenForm").addEventListener("submit",e=>{e.preventDefault();if(!$("#dCheck").checked)return;
  const a=huidig;a.naam=$("#dNaam").value.trim()||a.naam;a.omschrijving=$("#dOmschr").value.trim()||a.omschrijving;
  a.publiek={gebied:$("#dGebied").value,omschrijving:a.omschrijving,datum:vandaag()};bewaar();tekenNav();tekenOverzicht();tekenDelen();volgendeStap("delen");scrollTo({top:0});melding("Gepubliceerd in de Bibliotheek")});

/* ===== bibliotheek ===== */
let biebSort="likes",biebGebied="",biebZoek="";
function tekenBieb(){
  const gebieden=[...new Set(alleBieb().map(b=>b.gebied))];
  $("#biebGebieden").innerHTML=`<button type="button" data-gebied="" aria-pressed="${!biebGebied}">Alle rechtsgebieden</button>`+gebieden.map(g=>`<button type="button" data-gebied="${esc(g)}" aria-pressed="${biebGebied===g}">${esc(g)}</button>`).join("");
  const z=biebZoek.toLowerCase();
  let lijst=alleBieb().filter(b=>(!biebGebied||b.gebied===biebGebied)&&(!z||(b.naam+" "+b.omschrijving+" "+b.gebied+" "+b.auteur).toLowerCase().includes(z)));
  lijst.sort(biebSort==="likes"?(a,b)=>likes(b)-likes(a):(a,b)=>b.datum.localeCompare(a.datum));
  $("#biebLijst").innerHTML=lijst.length?lijst.map(b=>biebKaart(b)).join(""):`<div class="leegvak"><b>Niets gevonden</b><p>Probeer een ander woord, of kies alle rechtsgebieden.</p></div>`;
}
$("#biebZoek").addEventListener("input",e=>{biebZoek=e.target.value;tekenBieb()});
$("#biebGebieden").addEventListener("click",e=>{const b=e.target.closest("[data-gebied]");if(!b)return;biebGebied=b.dataset.gebied;tekenBieb()});
$("#biebSort").addEventListener("click",e=>{const b=e.target.closest("[data-sort]");if(!b)return;biebSort=b.dataset.sort;$$("#biebSort button").forEach(x=>x.setAttribute("aria-pressed",x===b));tekenBieb()});
document.addEventListener("click",e=>{const b=e.target.closest("[data-like]");if(!b)return;
  const id=b.dataset.like;OPS.likes[id]=!OPS.likes[id];if(!OPS.likes[id])delete OPS.likes[id];bewaar();
  const item=BIEB.find(x=>x.id===id);
  $$(`[data-like="${id}"]`).forEach(k=>{k.setAttribute("aria-pressed",!!OPS.likes[id]);k.querySelector("span").textContent=likes(item);if(OPS.likes[id]&&!reduce){k.classList.remove("klop");void k.offsetWidth;k.classList.add("klop")}});
  if(huidigScherm==="gedeeld")$("#gdLikes").textContent=likes(item);
  melding(OPS.likes[id]?"Gewaardeerd":"Waardering ingetrokken");
});

/* ===== gedeelde agent bekijken ===== */
function tekenGedeeld(){
  const b=alleBieb().find(x=>x.id===gedeeldId);if(!b)return;
  $("#gdNaam").textContent=b.naam;$("#gdOmschr").textContent=b.omschrijving;
  $("#gdMeta").innerHTML=`${ic("persoon")}${esc(wie(b))} · <span class="label-gebied">${esc(b.gebied)}</span> · bijgewerkt ${geleden(b.datum)}`;
  $("#gdLikes").textContent=likes(b);$("#gdOver").textContent=overgenomen(b);$("#gdProef").textContent=b.proef?`${b.proef[0]} van ${b.proef[1]}`:"–";
  $("#gdActies").innerHTML=b.eigen?`<a class="knop zacht" href="#overzicht" id="gdNaarEigen">Open je agent</a>`:
    `<button type="button" class="hartknop groot" data-like="${b.id}" aria-pressed="${!!OPS.likes[b.id]}">${ic("hart")}<span>${likes(b)}</span> Waardeer</button><button type="button" class="knop" id="gdNeemOver">${ic("kopie")}Neem over</button>`;
  if(b.eigen)$("#gdNaarEigen").addEventListener("click",e=>{e.preventDefault();kies(b.eigen.id,"overzicht")});
  else $("#gdNeemOver").addEventListener("click",()=>neemOver(b));
  $("#gdInstr").innerHTML=b.artikelen.map((a,i)=>`<div class="artikel"><h3><span>${i+1}</span>${esc(a.kop)}</h3>${a.leden.map((l,j)=>`<div class="lid"><span class="nr">${i+1}.${j+1}</span><p>${esc(l)}</p></div>`).join("")}</div>`).join("");
  $("#gdTools").innerHTML=b.tools.map(id=>{const t=TOOLS[id];return `<div class="rij"><span class="ikoon ${t.kleur}">${t.svg?ic(t.svg):t.icoon}</span><span class="tekst">${t.naam}<small>${t.tekst}</small></span></div>`}).join("");
}
function neemOver(b){
  const a=nieuweAgent({naam:b.naam,omschrijving:b.omschrijving,kort:b.omschrijving.length>60?b.omschrijving.slice(0,58)+"…":b.omschrijving,kleur:b.kleur,svg:b.svg,artikelen:b.artikelen,tools:b.tools},
    {herkomst:{id:b.id,naam:b.naam,auteur:b.auteur,gebied:b.gebied}});
  OPS.over[b.id]=(OPS.over[b.id]||0)+1;bewaar();
  melding(`Overgenomen. ${a.naam} staat nu onder Je agents`);kies(a.id,"overzicht");
}

/* ===== opstarten ===== */
tekenAgent();tekenRegister();tekenCode();zetModel();zetTech();
testUit=S.tests.map(draaiTest);tekenTests();stand();pzVoorstel();
route();laadStatus();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>requestAnimationFrame(groei));
})();
