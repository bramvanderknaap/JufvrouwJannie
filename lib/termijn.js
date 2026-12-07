// Termijnen berekenen volgens de Algemene termijnenwet (Atw).
// Gewone code: het taalmodel rekent nooit zelf, het vraagt deze functie.

const iso = (d) => d.toISOString().slice(0, 10);
const DAG = 86400000;

// Pasen (Gregoriaanse kalender, anonieme rekenregel)
function pasen(jaar) {
  const a = jaar % 19, b = Math.floor(jaar / 100), c = jaar % 100, d = Math.floor(b / 4), e = b % 4,
    f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30,
    i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451),
    n = h + l - 7 * m + 114;
  return Date.UTC(jaar, Math.floor(n / 31) - 1, (n % 31) + 1);
}

// Algemeen erkende feestdagen (art. 3 lid 1 Atw) en Goede Vrijdag (art. 3 lid 2 Atw)
export function feestdagen(jaar) {
  const p = pasen(jaar), t = (x) => iso(new Date(x));
  const koningsdag = new Date(Date.UTC(jaar, 3, 27)).getUTCDay() === 0 ? 26 : 27;
  return {
    [`${jaar}-01-01`]: "Nieuwjaarsdag",
    [t(p - 2 * DAG)]: "Goede Vrijdag", // gelijkgesteld, art. 3 lid 2 Atw
    [t(p + DAG)]: "Tweede Paasdag",
    [`${jaar}-04-${koningsdag}`]: "Koningsdag",
    [`${jaar}-05-05`]: "5 mei",
    [t(p + 39 * DAG)]: "Hemelvaartsdag",
    [t(p + 50 * DAG)]: "Tweede Pinksterdag",
    [`${jaar}-12-25`]: "Eerste Kerstdag",
    [`${jaar}-12-26`]: "Tweede Kerstdag",
  };
}

const geldig = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(Date.parse(s + "T00:00:00Z"));

export function berekenTermijn({ startdatum, maanden = 0, weken = 0, dagen = 0 }) {
  if (!geldig(String(startdatum || ""))) throw new Error("startdatum moet een datum zijn als JJJJ-MM-DD");
  maanden = Number(maanden) || 0; weken = Number(weken) || 0; dagen = Number(dagen) || 0;
  if (maanden < 0 || weken < 0 || dagen < 0 || maanden + weken + dagen === 0) throw new Error("geef een termijn op in maanden, weken of dagen");
  if (maanden > 240 || weken > 520 || dagen > 3660) throw new Error("termijn is te lang");

  const [j, m, d] = startdatum.split("-").map(Number);
  // Maanden: de termijn eindigt op dezelfde datum; bestaat die dag niet, dan de laatste dag van de maand.
  let eind = new Date(Date.UTC(j, m - 1 + maanden, d));
  if (maanden && eind.getUTCDate() !== d) eind = new Date(Date.UTC(j, m - 1 + maanden + 1, 0));
  eind = new Date(eind.getTime() + (weken * 7 + dagen) * DAG);

  // Art. 4 onder a Atw: de wet geldt niet voor termijnen van meer dan drie maanden,
  // meer dan twaalf weken of meer dan 90 dagen.
  const atw = maanden <= 3 && weken <= 12 && dagen <= 90;
  if (!atw) {
    return {
      startdatum, maanden, weken, dagen, einddatum: iso(eind), laatste_dag: iso(eind), verlengd: false, overgeslagen: [],
      toelichting: "De Algemene termijnenwet geldt niet voor deze termijn (art. 4 onder a Atw: meer dan drie maanden, twaalf weken of 90 dagen); er is niet verlengd.",
      let_op: "Ga na of een andere regeling verlenging voorschrijft.",
    };
  }

  // Art. 1 lid 1 Atw: eindigt de termijn op een zaterdag, zondag of erkende feestdag,
  // dan loopt hij door tot en met de eerstvolgende dag die dat niet is.
  const laatste = new Date(eind), overgeslagen = [];
  for (;;) {
    const w = laatste.getUTCDay(), f = feestdagen(laatste.getUTCFullYear())[iso(laatste)];
    if (w !== 0 && w !== 6 && !f) break;
    overgeslagen.push({ datum: iso(laatste), reden: f || (w === 0 ? "zondag" : "zaterdag") });
    laatste.setUTCDate(laatste.getUTCDate() + 1);
  }
  return {
    startdatum, maanden, weken, dagen,
    einddatum: iso(eind),
    laatste_dag: iso(laatste),
    verlengd: overgeslagen.length > 0,
    overgeslagen,
    toelichting: overgeslagen.length
      ? "De termijn eindigt op een dag die geen werkdag is; volgens art. 1 lid 1 Algemene termijnenwet loopt hij door tot en met de eerstvolgende werkdag."
      : "De termijn eindigt op een werkdag; de Algemene termijnenwet verlengt hem niet.",
    let_op: "Niet meegerekend: art. 2 Atw (minimaal twee werkdagen bij korte termijnen) en dagen die op grond van art. 3 lid 3 Atw bij besluit zijn gelijkgesteld.",
  };
}
