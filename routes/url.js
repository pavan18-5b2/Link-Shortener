const express  = require('express');
const router   = express.Router();
const validUrl = require('valid-url');
const { nanoid } = require('nanoid');
const config   = require('config');
const Url      = require('../models/Url');

// POST /api/url/shorten — create a short URL
router.post('/shorten', async (req, res) => {
  const { longUrl } = req.body;
  const baseUrl = config.get('baseUrl');

  if (!validUrl.isUri(baseUrl)) {
    return res.status(401).json({ error: 'Invalid base url' });
  }

  if (!validUrl.isUri(longUrl)) {
    return res.status(400).json({ error: 'Invalid long URL' });
  }

  try {
    // If this long URL was already shortened, return the existing one
    let url = await Url.findOne({ longUrl });
    if (url) return res.json(url);

    const urlCode = nanoid(8);
    const shortUrl = baseUrl + '/' + urlCode;

    url = new Url({ longUrl, shortUrl, urlCode });
    await url.save();
    res.json(url);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/url/all — list all shortened URLs
router.get('/all', async (req, res) => {
  try {
    const urls = await Url.find().sort({ createdAt: -1 });
    res.json(urls);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/url/analytics/:code — stats for one short link
router.get('/analytics/:code', async (req, res) => {
  try {
    const url = await Url.findOne({ urlCode: req.params.code });
    if (!url) return res.status(404).json({ error: 'URL not found' });

    res.json({
      shortUrl:  url.shortUrl,
      longUrl:   url.longUrl,
      clicks:    url.clicks,
      createdAt: url.createdAt
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;