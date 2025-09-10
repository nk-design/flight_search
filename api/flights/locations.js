export default async function handler(req, res) {
  const API_KEY = '8bLsxovyz3FgZM2UikPgNM2K';
  const { q } = req.query;
  if (!q) {
    res.status(400).json({ error: 'Missing query parameter' });
    return;
  }
  const url = `https://www.searchapi.io/api/v1/search?engine=google_flights_location_search&q=${encodeURIComponent(q)}&api_key=${API_KEY}`;
  try {
    const apiRes = await fetch(url);
    const data = await apiRes.json();
    res.status(200).json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'API request failed' });
  }
}
