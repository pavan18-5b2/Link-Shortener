const express = require('express');
const router  = express.Router();
const Url     = require('../models/Url');

// GET /:code — redirect and track the click
router.get('/:code', async (req, res) => {
  try {
    const url = await Url.findOne({ urlCode: req.params.code });

    if (url) {
      url.clicks += 1;       // track the click
      await url.save();
      return res.redirect(url.longUrl);
    } else {
      return res.status(404).json({ error: 'No URL found' });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;