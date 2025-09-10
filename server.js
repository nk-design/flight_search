const express = require('express');
const cors = require('cors');
const app = express();
const API_KEY = '8bLsxovyz3FgZM2UikPgNM2K';

app.use(cors());

app.get('/api/flights/locations', async (req, res) => {
  const { q } = req.query;
  if (!q) return res.status(400).json({ error: 'Missing query parameter' });
  const url = `https://www.searchapi.io/api/v1/search?engine=google_flights_location_search&q=${encodeURIComponent(q)}&api_key=${API_KEY}`;
  try {
    const apiRes = await fetch(url);
    const data = await apiRes.json();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'API request failed' });
  }
});

app.listen(3001, () => console.log('Proxy running on port 3001'));

if (typeof fetch === 'undefined') {
  global.fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));
}
