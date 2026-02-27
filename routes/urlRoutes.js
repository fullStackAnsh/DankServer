const express = require("express");
const router = express.Router();
const {
  createShortUrl,
  redirectToOriginal,
  healthChecker
} = require("../controllers/urlController");

//Health Checkup
router.get("/health",healthChecker);

// POST - Create short URL
router.post("/shorten", createShortUrl);

// GET - Redirect
router.get("/:shortUrl", redirectToOriginal);

module.exports = router;