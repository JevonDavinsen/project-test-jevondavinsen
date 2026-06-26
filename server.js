const express = require('express');
const path = require('path');
const https = require('https');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/ideas', (req, res) => {
  const pageNum = req.query['page[number]'] || 1;
  const pageSize = req.query['page[size]'] || 10;
  const sort = req.query['sort'] || '-published_at';

  const url = `https://suitmedia-backend.suitdev.com/api/ideas?page[number]=${pageNum}&page[size]=${pageSize}&append[]=small_image&append[]=medium_image&sort=${sort}`;

  console.log('Fetching:', url);

  const options = {
    headers: {
      'Accept': 'application/json',
      'User-Agent': 'Mozilla/5.0',
    }
  };

  https.get(url, options, (apiRes) => {
    let data = '';
    apiRes.on('data', chunk => data += chunk);
    apiRes.on('end', () => {
      res.setHeader('Content-Type', 'application/json');
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.status(apiRes.statusCode).send(data);
    });
  }).on('error', (err) => {
    console.error('Error:', err.message);
    res.status(500).json({ error: err.message });
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
