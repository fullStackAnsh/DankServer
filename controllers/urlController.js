const Url = require("../models/Url");

//Health Checker
exports.healthChecker = async (req,res) => {
  try{
    res.status(201).json({
      message: "Server is running",
    });
  }
  catch (error) {
    res.status(500).json({ message: "Server error" });
  }
}

// Create Short URL
exports.createShortUrl = async (req, res) => {
  try {
    const { originalUrl, shortUrl } = req.body;

    if (!originalUrl || !shortUrl) {
      return res.status(400).json({ message: "All fields required" });
    }

    // Check if shortUrl already exists
    const existing = await Url.findOne({ shortUrl });
    if (existing) {
      return res.status(400).json({ message: "Short URL already taken" });
    }

    const newUrl = await Url.create({
      originalUrl,
      shortUrl,
    });

    res.status(201).json({
      message: "Short URL created successfully",
      data: newUrl,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Redirect Logic
exports.redirectToOriginal = async (req, res) => {
  try {
    const { shortUrl } = req.params;

    const url = await Url.findOne({ shortUrl });

    if (!url) {
      return res.status(404).json({ message: "URL not found" });
    }

    return res.redirect(url.originalUrl);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};