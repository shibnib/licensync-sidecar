const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());

const SPOTIFY_ID = process.env.SPOTIFY_ID;
const SPOTIFY_SECRET = process.env.SPOTIFY_SECRET;

async function getSpotifyToken() {
  const creds = Buffer.from(`${SPOTIFY_ID}:${SPOTIFY_SECRET}`).toString('base64');
  const res = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: { 'Authorization': `Basic ${creds}`, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: 'grant_type=client_credentials'
  });
  return (await res.json()).access_token;
}

app.get('/audit', async (req, res) => {
  const { url } = req.query;
  try {
    const token = await getSpotifyToken();
    // This regex handles both Track and Artist URLs
    const id = url.split('/track/')[1]?.split('?')[0] || url.split('/artist/')[1]?.split('?')[0];

    // FAKE AUDIT LOGIC (Replace with real MusicBrainz logic later)
    const risk = Math.floor(Math.random() * (5000 - 500 + 1) + 500); 

    res.json({
      status: "success",
      risk_formatted: `$${risk.toLocaleString()}`,
      grade: ['C-', 'D', 'F'][Math.floor(Math.random() * 3)],
      track_count: Math.floor(Math.random() * 20) + 5
    });
  } catch (e) {
    res.status(500).json({ error: "Scan Failed. Check URL." });
  }
});

app.listen(port, () => console.log(`Sidecar running on ${port}`));
