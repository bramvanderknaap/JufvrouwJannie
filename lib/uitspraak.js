// Uitspraken ophalen via de open data van de Rechtspraak (data.rechtspraak.nl), op ECLI-nummer.

const ontsnap = (s) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'")
  .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n)).replace(/&amp;/g, "&");
const tag = (xml, naam) => { const m = xml.match(new RegExp(`<${naam}\\b[^>]*>([\\s\\S]*?)</${naam}>`)); return m ? m[1] : null; };
const plat = (x) => x ? ontsnap(x.replace(/\r/g, "").replace(/<\/(para|title|bridgehead|listitem)>/g, "\n").replace(/<[^>]+>/g, "")).replace(/[ \t]+/g, " ").replace(/ *\n */g, "\n").replace(/\n{2,}/g, "\n").trim() : null;

export async function haalUitspraak({ ecli }) {
  const e = String(ecli || "").trim().toUpperCase();
  if (!/^ECLI:NL:[A-Z0-9]+:\d{4}:[A-Z0-9.]+$/.test(e)) return { gevonden: false, fout: "Geef een geldig Nederlands ECLI-nummer, bijvoorbeeld ECLI:NL:HR:2019:1." };
  const r = await fetch(`https://data.rechtspraak.nl/uitspraken/content?id=${encodeURIComponent(e)}&return=DOC`, { headers: { "user-agent": "DeJunior/0.1" } });
  if (r.status === 404) return { gevonden: false, ecli: e, fout: "Deze uitspraak bestaat niet of is niet gepubliceerd op rechtspraak.nl." };
  if (!r.ok) throw new Error(`rechtspraak.nl gaf status ${r.status}`);
  const xml = await r.text();
  const meta = (naam) => plat(tag(xml, naam));
  let tekst = plat(tag(xml, "uitspraak") || tag(xml, "conclusie")) || "";
  if (tekst.length > 5000) tekst = tekst.slice(0, 5000) + " […]";
  return {
    gevonden: true,
    ecli: e,
    instantie: meta("dcterms:creator"),
    datum: meta("dcterms:date"),
    zaaknummer: meta("psi:zaaknummer"),
    rechtsgebied: meta("dcterms:subject"),
    procedure: meta("psi:procedure"),
    inhoudsindicatie: plat(tag(xml, "inhoudsindicatie")),
    tekst_begin: tekst,
    bron: `https://uitspraken.rechtspraak.nl/details?id=${encodeURIComponent(e)}`,
  };
}
