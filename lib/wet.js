// Wetsartikelen ophalen uit het Basiswettenbestand (wetten.overheid.nl).
// Bron: SRU-zoekdienst van overheid.nl + de officiële XML van de geldende versie.

const SRU = "https://zoekservice.overheid.nl/sru/Search";

// Veelgebruikte wetten. Het BWB-nummer is het vaste nummer van een wet in het Basiswettenbestand.
const WETTEN = {
  rv: "BWBR0001827", atw: "BWBR0002448", awb: "BWBR0005537", sr: "BWBR0001854", sv: "BWBR0001903",
  bw1: "BWBR0002656", bw2: "BWBR0003045", bw3: "BWBR0005291", bw4: "BWBR0002761", bw5: "BWBR0005288",
  bw6: "BWBR0005289", bw7: "BWBR0005290", bw8: "BWBR0005287", bw10: "BWBR0030068", uavg: "BWBR0040940",
};
const NAMEN = {
  "wetboekvanburgerlijkerechtsvordering": "rv", "algemenetermijnenwet": "atw", "algemenewetbestuursrecht": "awb",
  "wetboekvanstrafrecht": "sr", "wetboekvanstrafvordering": "sv", "uitvoeringswetalgemeneverordeninggegevensbescherming": "uavg",
};

const ontsnap = (s) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'")
  .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n)).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16))).replace(/&amp;/g, "&");
const tag = (xml, naam) => { const m = xml.match(new RegExp(`<${naam}[^>]*>([\\s\\S]*?)</${naam}>`)); return m ? ontsnap(m[1].trim()) : null; };

// "BW 6", "6 BW", "Boek 6 BW", "art. 7:658 BW" -> sleutel uit WETTEN
export function wetSleutel(wet, artikel = "") {
  const w = String(wet || "").toLowerCase().replace(/[.\s_-]/g, "");
  if (/^bwbr\d{7}$/.test(w)) return { id: w.toUpperCase() };
  if (WETTEN[w]) return { sleutel: w, id: WETTEN[w] };
  if (NAMEN[w]) return { sleutel: NAMEN[w], id: WETTEN[NAMEN[w]] };
  if (/bw|burgerlijkwetboek/.test(w)) {
    const boek = (w.match(/(\d+)/) || [])[1] || (String(artikel).match(/^(\d+):/) || [])[1];
    if (boek && WETTEN["bw" + boek]) return { sleutel: "bw" + boek, id: WETTEN["bw" + boek] };
    return { fout: 'Noem het boek van het Burgerlijk Wetboek, bijvoorbeeld "BW 6" of artikel "6:162".' };
  }
  return { fout: `Onbekende wet "${wet}". Gebruik een afkorting (Rv, Atw, Awb, Sr, Sv, BW 1 t/m BW 10, UAVG) of een BWB-nummer (BWBR...).` };
}

const cache = new Map(); // XML per versie, blijft bewaard zolang de server warm is

async function geldendeVersie(id, peildatum) {
  const q = `dcterms.identifier==${id} and overheidbwb.geldigheidsdatum==${peildatum}`;
  const url = `${SRU}?version=1.2&operation=searchRetrieve&x-connection=BWB&maximumRecords=1&query=${encodeURIComponent(q)}`;
  const r = await fetch(url, { headers: { "user-agent": "DeJunior/0.1" } });
  if (!r.ok) throw new Error(`zoekdienst overheid.nl gaf status ${r.status}`);
  const xml = await r.text();
  const locatie = tag(xml, "overheidbwb:locatie_toestand");
  if (!locatie) return null;
  return { locatie, titel: tag(xml, "dcterms:title"), sinds: tag(xml, "overheidbwb:geldigheidsperiode_startdatum") };
}

async function haalXml(url) {
  if (cache.has(url)) return cache.get(url);
  const r = await fetch(url, { headers: { "user-agent": "DeJunior/0.1" } });
  if (!r.ok) throw new Error(`wettenbestand gaf status ${r.status}`);
  const xml = await r.text();
  if (cache.size > 6) cache.delete(cache.keys().next().value);
  cache.set(url, xml);
  return xml;
}

function platteTekst(xml) {
  return ontsnap(xml
    .replace(/<meta-data>[\s\S]*?<\/meta-data>/g, "")
    .replace(/<kop>[\s\S]*?<\/kop>/g, "")
    .replace(/<redactie[\s\S]*?<\/redactie>/g, "")
    .replace(/<lidnr\b[^>]*>([\s\S]*?)<\/lidnr>/g, "\n$1. ")
    .replace(/<li\.nr\b[^>]*>([\s\S]*?)<\/li\.nr>/g, "\n   $1 ")
    .replace(/<\/al>/g, " ")
    .replace(/<[^>]+>/g, ""))
    .replace(/\.\. /g, ". ").replace(/[ \t]+/g, " ").replace(/ *\n */g, "\n").replace(/\n{2,}/g, "\n").trim();
}

export async function zoekWetsartikel({ wet, artikel, lid, peildatum }) {
  if (!wet || !artikel) throw new Error("geef de wet en het artikelnummer op");
  const dag = /^\d{4}-\d{2}-\d{2}$/.test(String(peildatum || "")) ? peildatum : new Date().toISOString().slice(0, 10);
  const w = wetSleutel(wet, artikel);
  if (w.fout) return { gevonden: false, fout: w.fout };
  const nr = String(artikel).replace(/^(art(ikel)?\.?\s*)/i, "").replace(/^\d+:/, "").trim().toLowerCase();

  const versie = await geldendeVersie(w.id, dag);
  if (!versie) return { gevonden: false, fout: `Geen geldende versie gevonden van ${w.id} op ${dag}.` };
  const xml = await haalXml(versie.locatie);

  const artikelen = xml.match(/<artikel\b[^>]*>[\s\S]*?<\/artikel>/g) || [];
  const hit = artikelen.find((a) => {
    const kopnr = (a.match(/<kop>[\s\S]*?<nr\b[^>]*>([\s\S]*?)<\/nr>/) || [])[1];
    return kopnr && ontsnap(kopnr).trim().toLowerCase() === nr && !/status="vervallen"/.test(a.slice(0, 600));
  });
  const bron = `https://wetten.overheid.nl/jci1.3:c:${w.id}&artikel=${encodeURIComponent(nr)}${lid ? "&lid=" + lid : ""}&g=${dag}`;
  if (!hit) return { gevonden: false, wet: versie.titel, fout: `Artikel ${artikel} staat niet (meer) in de geldende versie van ${versie.titel}.`, bron };

  let tekst = platteTekst(hit), lidTekst = null;
  if (lid) {
    const leden = hit.match(/<lid\b[^>]*>[\s\S]*?<\/lid>/g) || [];
    const l = leden.find((x) => (x.match(/<lidnr\b[^>]*>([\s\S]*?)<\/lidnr>/) || [])[1]?.trim() === String(lid));
    lidTekst = l ? platteTekst(l).replace(/^\d+\.\s*/, "") : null;
  }
  if (tekst.length > 6000) tekst = tekst.slice(0, 6000) + " […]";
  return {
    gevonden: true,
    wet: versie.titel,
    artikel: nr,
    lid: lid || null,
    lid_tekst: lidTekst,
    ...(lid && !lidTekst ? { let_op: `Lid ${lid} bestaat niet in dit artikel; hieronder de hele tekst.` } : {}),
    tekst,
    geldend_sinds: versie.sinds,
    peildatum: dag,
    bron,
  };
}
