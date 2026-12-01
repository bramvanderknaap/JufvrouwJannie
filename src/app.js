// De Junior, eenvoudige versie.
// Vijf schermen: overzicht, opdracht geven, aanpassen, nieuwe junior (drie stappen) en hulp.
// In deze proefversie werkt alleen de Termijnbewaker echt; de rekencode hieronder draait in je browser.
(function(){
"use strict";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const rustig=matchMedia("(prefers-reduced-motion: reduce)").matches;
const wacht=ms=>new Promise(r=>setTimeout(r,rustig?Math.min(ms,150):ms));
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");

/* ===== datums ===== */
const DAGEN=["zondag","maandag","dinsdag","woensdag","donderdag","vrijdag","zaterdag"];
const MAANDEN=["januari","februari","maart","april","mei","juni","juli","augustus","september","oktober","november","december"];
const dagVan=iso=>{const [j,m,d]=iso.split("-").map(Number);return new Date(Date.UTC(j,m-1,d)).getUTCDay()};
function datum(iso,metDag=true){const [j,m,d]=iso.split("-").map(Number);return (metDag?DAGEN[dagVan(iso)]+" ":"")+d+" "+MAANDEN[m-1]+" "+j}
const twee=n=>String(n).padStart(2,"0");
function leesDatum(tekst){
  let m=tekst.match(new RegExp("(\\d{1,2})\\s+("+MAANDEN.join("|")+")\\s+(\\d{4})","i"));
  if(m)return `${m[3]}-${twee(MAANDEN.indexOf(m[2].toLowerCase())+1)}-${twee(m[1])}`;
  m=tekst.match(/(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})/);
  if(m&&+m[2]>=1&&+m[2]<=12&&+m[1]>=1&&+m[1]<=31)return `${m[3]}-${twee(m[2])}-${twee(m[1])}`;
  return null;
}
const nuTijd=()=>{const n=new Date();return twee(n.getHours())+":"+twee(n.getMinutes())};

/* ===== rekenen: termijn in maanden, met weekenden en feestdagen (art. 1 en 3 Atw) ===== */
function feestdagen(jaar){
  const iso=x=>new Date(x).toISOString().slice(0,10);
  const a=jaar%19,b=Math.floor(jaar/100),c=jaar%100,dd=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),
    g=Math.floor((b-f+1)/3),h=(19*a+b-dd-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,
    mm=Math.floor((a+11*h+22*l)/451),n=h+l-7*mm+114;
  const pasen=Date.UTC(jaar,Math.floor(n/31)-1,(n%31)+1),D=86400000;
  const koning=new Date(Date.UTC(jaar,3,27)).getUTCDay()===0?26:27;
  return {[`${jaar}-01-01`]:"Nieuwjaarsdag",[iso(pasen-2*D)]:"Goede Vrijdag",[iso(pasen+D)]:"Tweede Paasdag",
    [`${jaar}-04-${koning}`]:"Koningsdag",[`${jaar}-05-05`]:"Bevrijdingsdag",[iso(pasen+39*D)]:"Hemelvaartsdag",
    [iso(pasen+50*D)]:"Tweede Pinksterdag",[`${jaar}-12-25`]:"Eerste Kerstdag",[`${jaar}-12-26`]:"Tweede Kerstdag"};
}
function berekenTermijn(start,maanden){
  const [j,m,d]=start.split("-").map(Number), iso=x=>x.toISOString().slice(0,10);
  const eind=new Date(Date.UTC(j,m-1+maanden,d));
  if(eind.getUTCDate()!==d)eind.setUTCDate(0);
  const laatste=new Date(eind);let reden=null;
  for(;;){
    const w=laatste.getUTCDay(),feest=feestdagen(laatste.getUTCFullYear())[iso(laatste)];
    if(w!==0&&w!==6&&!feest)break;
    if(!reden)reden=feest||DAGEN[w];
    laatste.setUTCDate(laatste.getUTCDate()+1);
  }
  return {eind:iso(eind),laatste:iso(laatste),reden};
}

/* ===== junioren ===== */
const MAG=[
  {k:"zoek",wat:"Wetsartikelen opzoeken en termijnen uitrekenen"},
  {k:"mail",wat:"Een e-mail klaarzetten in je mailprogramma"}
];
const junioren=[{
  id:"termijn",naam:"Termijnbewaker",werkt:true,
  wat:"Rekent uit tot wanneer je hoger beroep kunt instellen. Zet op verzoek een e-mail aan de cliënt klaar.",
  zinnen:["Zoek eerst het wetsartikel op dat de termijn regelt.","Reken de termijn uit met de rekenhulp, nooit uit je hoofd.","Kijk of de laatste dag op een zaterdag, zondag of feestdag valt.","Noem bij elk antwoord het wetsartikel waarop het berust.","Weet je iets niet zeker, zeg dat dan."],
  mag:{zoek:"zelf",mail:"vragen"},
  eerder:[
    {d:"26 november",v:"Vonnis van 25 september 2026, tot wanneer hoger beroep?",a:"maandag 28 december 2026",fout:true},
    {d:"24 november",v:"Vonnis van 10 maart 2026, tot wanneer hoger beroep?",a:"woensdag 10 juni 2026"},
    {d:"20 november",v:"Vonnis van 1 juli 2026, termijn en e-mail aan de cliënt",a:"donderdag 1 oktober 2026"}
  ]
}];
let huidig=junioren[0];
const korteZin=t=>{const z=t.split(/(?<=\.)\s/)[0];return z};

/* ===== schermen ===== */
const SCHERMEN=["start","opdracht","aanpassen","nieuw","hulp"];
function route(){
  let s=location.hash.slice(1);if(!SCHERMEN.includes(s))s="start";
  $$("[data-scherm]").forEach(x=>x.hidden=x.dataset.scherm!==s);
  if(s==="start")tekenOverzicht();
  if(s==="opdracht")tekenOpdracht();
  if(s==="aanpassen")tekenAanpassen();
  if(s==="nieuw")nieuwBegin();
  scrollTo({top:0});
  requestAnimationFrame(groeiAlles);
}
addEventListener("hashchange",route);
function ga(s){if(location.hash==="#"+s)route();else location.hash=s}

let mT;function melding(t){const m=$("#melding");m.textContent=t;m.classList.add("zicht");clearTimeout(mT);mT=setTimeout(()=>m.classList.remove("zicht"),3000)}

/* ===== overzicht ===== */
function tekenOverzicht(){
  $("#junioren").innerHTML=junioren.map((j,i)=>`<div class="kaart">
    <span><b>${esc(j.naam)}</b><span class="kaart-uitleg">${esc(korteZin(j.wat))}</span></span>
    <span class="acties"><button class="knop" type="button" data-geef="${i}">Geef een opdracht</button><button class="knop-zacht" type="button" data-pas="${i}">Aanpassen</button></span></div>`).join("");
}
$("#junioren").addEventListener("click",e=>{
  const g=e.target.closest("[data-geef]"),p=e.target.closest("[data-pas]");
  if(g){huidig=junioren[+g.dataset.geef];ga("opdracht")}
  if(p){huidig=junioren[+p.dataset.pas];ga("aanpassen")}
});
$("#nieuwKnop").addEventListener("click",()=>ga("nieuw"));

/* ===== opdracht geven ===== */
let laatstGetekend=null;
function tekenOpdracht(){
  $("#opTitel").textContent=huidig.naam;$("#opUitleg").textContent=huidig.wat;
  if(laatstGetekend!==huidig){
    laatstGetekend=huidig;$("#werk").hidden=true;$("#stappen").innerHTML="";$("#antwoord").innerHTML="";
    if(!huidig.werkt){$("#opTekst").value="";$("#opTekst").placeholder="Typ hier je opdracht, zoals in een e-mail aan een collega."}
  }
  $("#eerder").innerHTML=huidig.eerder.length?huidig.eerder.map(r=>`<li><span class="d">${esc(r.d)}</span><br>${esc(r.v)}<br>Antwoord: <b>${esc(r.a)}</b>${r.fout?' <span class="fout">(door jou verbeterd)</span>':""}</li>`).join(""):"<li>Nog geen opdrachten.</li>";
}
function groei(t){t.style.height="auto";t.style.height=t.scrollHeight+2+"px"}
function groeiAlles(){$$(".zinnen textarea, textarea.groei").forEach(t=>{if(t.offsetParent)groei(t)})}
document.addEventListener("input",e=>{if(e.target.matches(".zinnen textarea, textarea.groei"))groei(e.target)});
addEventListener("resize",()=>requestAnimationFrame(groeiAlles));

function stapRij(bol,html){
  const li=document.createElement("li");
  li.innerHTML=`<span class="bol ${bol}" aria-hidden="true">${bol==="af"?"✓":bol==="vraag-ic"?"?":""}</span><div class="stap-tekst">${html}</div>`;
  $("#stappen").appendChild(li);
  const r=li.getBoundingClientRect();if(r.bottom>innerHeight-40)li.scrollIntoView({block:"center",behavior:rustig?"auto":"smooth"});
  return li;
}
async function stap(html,duur=900){
  const li=stapRij("bezig",html);await wacht(duur);
  const b=li.querySelector(".bol");b.className="bol af";b.textContent="✓";return li;
}
function vraag(html,ja,nee,extra=""){
  const li=stapRij("vraag-ic",`<div class="vraagkaart"><p class="q">${html}</p>${extra}<div class="knoppen" style="margin-top:0"><button class="knop" type="button" data-a="1">${ja}</button><button class="knop-zacht" type="button" data-a="0">${nee}</button></div></div>`);
  return new Promise(res=>li.querySelectorAll("[data-a]").forEach(b=>b.addEventListener("click",()=>{
    const ok=b.dataset.a==="1";li.querySelector(".knoppen").outerHTML=`<p class="${ok?"klaar-tekst":""}">${ok?"Je gaf akkoord":"Je zei nee"} om ${nuTijd()}.</p>`;
    const bol=li.querySelector(".bol");bol.className="bol af";bol.textContent=ok?"✓":"–";res(ok)},{once:true})));
}

let bezig=false;
$("#opForm").addEventListener("submit",async e=>{
  e.preventDefault();if(bezig)return;
  const tekst=$("#opTekst").value.trim();
  if(!tekst){$("#opTekst").focus();melding("Typ eerst een opdracht");return}
  bezig=true;const knop=$("#opKnop");knop.disabled=true;knop.textContent="Je junior is bezig…";
  $("#werk").hidden=false;$("#stappen").innerHTML="";$("#antwoord").innerHTML="";
  try{ if(huidig.werkt)await termijnOpdracht(tekst);else await nogNiet(); }
  finally{bezig=false;knop.disabled=false;knop.textContent="Geef nog een opdracht"}
});

async function nogNiet(){
  await stap("Ik lees je opdracht.",700);
  $("#antwoord").innerHTML=`<div class="antwoord"><p class="label">Nog niet beschikbaar</p><p class="uitleg-a">In deze proefversie kan alleen de Termijnbewaker al echt werken. Je afspraken met ${esc(huidig.naam)} zijn wel bewaard, zolang je deze pagina openhoudt.</p></div>`;
}

const ART339="Indien de wet niet anders bepaalt, moet hoger beroep worden ingesteld binnen drie maanden, te rekenen van de dag van de uitspraak.";
const ATW1="Een in een wet gestelde termijn die op een zaterdag, op een zondag of op een algemeen erkende feestdag eindigt, wordt verlengd tot en met de eerstvolgende dag die niet een zaterdag, zondag of algemeen erkende feestdag is.";

async function termijnOpdracht(tekst){
  const vonnis=leesDatum(tekst);
  if(!vonnis){
    await stap("Ik lees je opdracht.",700);
    $("#antwoord").innerHTML=`<div class="antwoord"><p class="label">Ik heb nog iets nodig</p><p class="uitleg-a">Ik vind in je opdracht geen datum van het vonnis. Zet de datum erin, bijvoorbeeld <i>5 september 2026</i>, en geef de opdracht opnieuw.</p></div>`;
    return;
  }
  const wilMail=/e-?mail|mail/i.test(tekst);
  await stap(`Ik lees je opdracht. Het gaat om hoger beroep tegen een vonnis van ${datum(vonnis,false)}.`,800);

  if(huidig.mag.zoek==="vragen"){
    const ok=await vraag("Mag ik het wetsartikel opzoeken en de termijn uitrekenen?","Ja, ga door","Nee, stop");
    if(!ok){$("#antwoord").innerHTML=`<div class="antwoord"><p class="label">Gestopt</p><p class="uitleg-a">Ik ben gestopt, zoals je vroeg. Er is niets opgezocht of uitgerekend.</p></div>`;return}
  }
  await stap(`Ik zoek op welke termijn geldt.<div class="citaat">“${ART339}”<small>Artikel 339 lid 1 Wetboek van Burgerlijke Rechtsvordering</small></div>`,1100);
  const r=berekenTermijn(vonnis,3);
  await stap(`Ik reken drie maanden vanaf ${datum(vonnis,false)}. Dat komt uit op ${datum(r.eind)}.`,900);
  if(r.laatste!==r.eind){
    const wat=DAGEN.includes(r.reden)?`een ${r.reden}`:r.reden;
    await stap(`${datum(r.eind,false)} is ${wat}. Dan schuift de termijn door naar de eerstvolgende werkdag: ${datum(r.laatste)}.<div class="citaat">“${ATW1}”<small>Artikel 1 lid 1 Algemene termijnenwet</small></div>`,1100);
  }else{
    await stap(`${datum(r.laatste)} is een gewone werkdag. Daar verandert dus niets aan.`,800);
  }

  let mail=null;
  if(wilMail){
    const aanhef=/bakker/i.test(tekst)?"Geachte heer Bakker,":"Geachte heer, mevrouw,";
    const m={onderwerp:"Termijn voor hoger beroep",tekst:[aanhef,`Tegen het vonnis van ${datum(vonnis,false)} kunt u hoger beroep instellen tot en met ${datum(r.laatste)}.`,"Wilt u mij uiterlijk twee weken daarvoor laten weten of u in hoger beroep wilt? Dan kan ik alles op tijd voorbereiden.","Met vriendelijke groet,"]};
    const voorbeeld=`<div class="mail"><p class="onderwerp">Onderwerp: ${esc(m.onderwerp)}</p>${m.tekst.map(p=>`<p>${esc(p)}</p>`).join("")}</div>`;
    if(huidig.mag.mail==="vragen"){
      mail=await vraag("Mag ik deze e-mail klaarzetten bij je concepten? Ik verstuur hem niet.","Ja, zet klaar","Nee, niet doen",voorbeeld);
      if(mail)await stap("Ik zet de e-mail klaar bij je concepten. Er is niets verstuurd.",700);
    }else{
      await stap("Ik zet een e-mail aan de cliënt klaar bij je concepten. Er is niets verstuurd."+voorbeeld,900);mail=true;
    }
  }

  const verlengd=r.laatste!==r.eind;
  $("#antwoord").innerHTML=`<div class="antwoord" id="antw">
    <p class="label">Antwoord</p>
    <p class="groot">Je cliënt kan uiterlijk op <strong>${datum(r.laatste)}</strong> hoger beroep instellen.</p>
    <p class="uitleg-a">De termijn is drie maanden vanaf de dag van de uitspraak en loopt af op ${datum(r.eind)}.${verlengd?" Omdat dat geen werkdag is, schuift de laatste dag door naar de eerstvolgende werkdag.":""}${mail===true?" De e-mail aan je cliënt staat klaar bij je concepten.":mail===false?" Ik heb geen e-mail klaargezet.":""}</p>
    <p class="bron">Gebaseerd op: artikel 339 lid 1 Rv${verlengd?" en artikel 1 lid 1 Algemene termijnenwet":""}.</p>
    <p class="let">Controleer deze termijn zelf voordat je erop vertrouwt.</p>
    <div class="klopt" id="klopt"><p class="q">Klopt dit antwoord?</p>
      <div class="rij"><button class="knop-zacht" type="button" data-klopt="ja">Ja, het klopt</button><button class="knop-zacht" type="button" data-klopt="nee">Nee, er klopt iets niet</button></div></div>
  </div>`;
  const regel={d:"Vandaag",v:tekst.length>90?tekst.slice(0,88)+"…":tekst,a:datum(r.laatste)};
  huidig.eerder.unshift(regel);tekenOpdracht();
  const a=$("#antw");if(a.getBoundingClientRect().top>innerHeight-120)a.scrollIntoView({block:"start",behavior:rustig?"auto":"smooth"});

  $("#klopt").addEventListener("click",e=>{
    const b=e.target.closest("[data-klopt]");if(!b)return;
    if(b.dataset.klopt==="ja"){$("#klopt").innerHTML=`<p class="klaar-tekst">Dank je. Genoteerd dat dit antwoord klopt.</p>`;return}
    $("#klopt").innerHTML=`<form id="verbeter"><label class="q" for="juist" style="display:block">Wat is de juiste laatste dag?</label>
      <div class="rij"><input type="date" id="juist" value="${r.laatste}" required><button class="knop" type="submit">Opslaan</button></div></form>`;
    $("#verbeter").addEventListener("submit",ev=>{ev.preventDefault();const j=$("#juist").value;if(!j)return;
      regel.a=datum(j);regel.fout=true;tekenOpdracht();
      $("#klopt").innerHTML=`<p class="klaar-tekst">Opgeslagen. Ik onthoud deze zaak en controleer mijn werk er voortaan aan.</p>`});
  });
}

/* ===== afspraken (instructie) en toestemming ===== */
function tekenZinnen(ol,zinnen){
  $(ol).innerHTML="";zinnen.forEach(z=>voegZin(ol,z,false));
}
function voegZin(ol,tekst="",focus=true){
  const li=document.createElement("li");
  li.innerHTML=`<textarea rows="1" aria-label="Afspraak"></textarea><button class="weg" type="button">Weghalen</button>`;
  li.querySelector("textarea").value=tekst;$(ol).appendChild(li);
  const t=li.querySelector("textarea");if(t.offsetParent)groei(t);if(focus)t.focus();
}
document.addEventListener("click",e=>{
  const w=e.target.closest(".weg");if(w){w.closest("li").remove();return}
  const p=e.target.closest("[data-zin-erbij]");if(p)voegZin("#"+p.dataset.zinErbij);
});
const leesZinnen=ol=>$$(ol+" textarea").map(t=>t.value.trim()).filter(Boolean);

function tekenMag(doel,mag,pre){
  $(doel).innerHTML=MAG.map(x=>`<div class="keus" role="radiogroup" aria-label="${esc(x.wat)}"><p class="wat">${esc(x.wat)}</p><div class="opties">
    <label><input type="radio" name="${pre}-${x.k}" value="zelf" ${mag[x.k]==="zelf"?"checked":""}>Mag hij zelf</label>
    <label><input type="radio" name="${pre}-${x.k}" value="vragen" ${mag[x.k]==="vragen"?"checked":""}>Eerst aan mij vragen</label></div></div>`).join("")+
    `<div class="keus"><p class="wat">Iets versturen, ondertekenen of indienen</p><p class="vast">Nooit. Dat doe je altijd zelf.</p></div>`;
}
const leesMag=pre=>Object.fromEntries(MAG.map(x=>[x.k,(document.querySelector(`input[name="${pre}-${x.k}"]:checked`)||{}).value||"vragen"]));

/* ===== aanpassen ===== */
function tekenAanpassen(){
  $("[data-scherm=aanpassen] h1").textContent=huidig.naam+" aanpassen";
  $("#aWat").value=huidig.wat;tekenZinnen("#aZinnen",huidig.zinnen);tekenMag("#aMag",huidig.mag,"a");
}
$("#aOpslaan").addEventListener("click",()=>{
  const wat=$("#aWat").value.trim();if(!wat){$("#aWat").focus();melding("Vul eerst in wat hij doet");return}
  huidig.wat=wat;huidig.zinnen=leesZinnen("#aZinnen");huidig.mag=leesMag("a");
  melding("Opgeslagen");ga("opdracht");
});

/* ===== nieuwe junior ===== */
const VOORBEELD=[
  {knop:"Termijnen uitrekenen",wat:"Reken uit tot wanneer mijn cliënt hoger beroep kan instellen.",naam:"Termijnbewaker 2",
    zinnen:["Zoek eerst het wetsartikel op dat de termijn regelt.","Reken de termijn uit met de rekenhulp, nooit uit je hoofd.","Kijk of de laatste dag op een zaterdag, zondag of feestdag valt.","Noem bij elk antwoord het wetsartikel waarop het berust."]},
  {knop:"Een dagvaarding controleren",wat:"Controleer een conceptdagvaarding op de wettelijke vereisten.",naam:"Dagvaardingcontrole",
    zinnen:["Lees de conceptdagvaarding helemaal door.","Controleer of alle verplichte onderdelen erin staan (artikel 45 en 111 Rv).","Noem bij elk ontbrekend onderdeel het artikel.","Verander zelf niets aan het stuk."]},
  {knop:"Een processtuk samenvatten",wat:"Vat een processtuk samen met de standpunten van beide partijen.",naam:"Samenvatter",
    zinnen:["Lees het processtuk helemaal door.","Zet de standpunten van beide partijen apart onder elkaar.","Noem bij elk standpunt de bladzijde.","Geef geen eigen oordeel over de zaak."]}
];
const ALGEMEEN=["Lees eerst de opdracht en de stukken die je krijgt.","Noem bij elk antwoord waarop je het baseert.","Weet je iets niet zeker, zeg dat dan."];
$("#nVoorbeelden").innerHTML=VOORBEELD.map((v,i)=>`<button type="button" data-vb="${i}">${esc(v.knop)}</button>`).join("");
$("#nVoorbeelden").addEventListener("click",e=>{const b=e.target.closest("[data-vb]");if(b)$("#nWat").value=VOORBEELD[+b.dataset.vb].wat});
let nStap=1;
function nieuwBegin(){nStap=1;$("#nWat").value="";$("#nNaam").value="";toonNStap()}
function toonNStap(){$$("[data-nstap]").forEach(d=>d.hidden=+d.dataset.nstap!==nStap);$("#nStap").textContent=`Stap ${nStap} van 3`;scrollTo({top:0});requestAnimationFrame(groeiAlles)}
const vbBij=t=>VOORBEELD.find(v=>v.wat===t.trim());
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-naar]");if(!b)return;const naar=+b.dataset.naar;
  if(nStap===1&&naar===2){
    const t=$("#nWat").value.trim();if(!t){$("#nWat").focus();melding("Schrijf eerst in één zin wat hij moet doen");return}
    const vb=vbBij(t);tekenZinnen("#nZinnen",vb?vb.zinnen:ALGEMEEN);
    if(!$("#nNaam").value)$("#nNaam").value=vb?vb.naam:"Nieuwe junior";
  }
  if(naar===3&&!$("#nMag").innerHTML)tekenMag("#nMag",{zoek:"zelf",mail:"vragen"},"n");
  nStap=naar;toonNStap();
});
$("#nKlaar").addEventListener("click",()=>{
  const naam=$("#nNaam").value.trim()||"Nieuwe junior";
  const vb=vbBij($("#nWat").value);
  junioren.push({id:"j"+Date.now(),naam,werkt:!!vb&&vb===VOORBEELD[0],wat:$("#nWat").value.trim(),zinnen:leesZinnen("#nZinnen"),mag:leesMag("n"),eerder:[]});
  $("#nMag").innerHTML="";melding(`${naam} staat klaar`);ga("start");
});

route();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>requestAnimationFrame(groeiAlles));
})();
