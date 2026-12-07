// Vertelt de browser of de echte agent aan kan (zonder geheimen prijs te geven).
export default function handler(req, res) {
  res.setHeader("cache-control", "no-store");
  res.status(200).json({
    sleutel: Boolean(process.env.ANTHROPIC_API_KEY),
    code: Boolean(process.env.JUNIOR_TOEGANGSCODE),
    model: "claude-opus-5-5",
  });
}
