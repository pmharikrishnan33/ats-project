const express = require("express");
const multer = require("multer");
const { analyzeResumes } = require("../controllers/atsController");
const path = require("path");
const fs = require("fs");
const router = express.Router();

// Multer storage
const storage = multer.diskStorage({
  destination: "uploads/resumes",
  filename: (req, file, cb) => {
    // Save with timestamp + original name
    const savedName = Date.now() + "-" + file.originalname;
    cb(null, savedName);
  }
});

const upload = multer({ storage });

// Analyze resumes
router.post("/analyze", upload.array("resumes"), analyzeResumes);

// Download route
router.get("/download/:fileName", (req, res) => {
  try {
    const fileName = decodeURIComponent(req.params.fileName);

    // Ensure full path
    const filePath = path.join(process.cwd(), "uploads/resumes", fileName);

    // Check file exists
    if (!fs.existsSync(filePath)) {
      return res.status(404).send("File not found");
    }

    // Send file
    res.download(filePath, fileName);
  } catch (err) {
    console.error("Download error:", err.message);
    res.status(500).send("File download failed");
  }
});

module.exports = router;
