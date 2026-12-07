// Voert één gereedschap uit, zoals het taalmodel dat vroeg. Gebruikt alleen openbare bronnen.
import { voerUit } from "../lib/gereedschap.js";

export default async function handler(req, res) {
  res.setHeader("cache-control", "no-store");
  try {
    const body = req.method === "POST" ? (typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {}) : null;
    const naam = body ? body.naam : req.query.naam;
    let input = body ? body.input : { ...req.query };
    if (!body) delete input.naam;
    if (!naam) return res.status(400).json({ ok: false, fout: "naam ontbreekt" });
    const t0 = Date.now();
    const uitkomst = await voerUit(String(naam), input || {});
    res.status(200).json({ ok: true, uitkomst, ms: Date.now() - t0 });
  } catch (e) {
    res.status(200).json({ ok: false, fout: String(e && e.message ? e.message : e) });
  }
}
