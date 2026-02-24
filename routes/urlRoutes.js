const express = require("express");
const router = express.Router();
const {
  createShortUrl,
  redirectToOriginal,
} = require("../controllers/urlController");

// POST - Create short URL
router.post("/shorten", createShortUrl);

// GET - Redirect
router.get("/:shortUrl", redirectToOriginal);

module.exports = router;