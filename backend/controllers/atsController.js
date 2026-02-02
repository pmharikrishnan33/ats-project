const pdfToText = require("../services/pdfToText");
const extractKeywords = require("../services/keywordExtractor");
const matchResumes = require("../services/matcher");

exports.analyzeResumes = async (req, res) => {
  try {
    const jobDescription = req.body.jobDescription;
    const resumes = req.files; // Array of uploaded files

    if (!resumes || resumes.length === 0) {
      return res.status(400).json({ message: "No resumes uploaded" });
    }

    // Example: extract text and do keyword analysis
    const results = [];

    for (const resume of resumes) {
      const text = await pdfToText(resume.path); // Your pdf-to-text function
      const keywords = extractKeywords(jobDescription, text); // Your keyword logic

      results.push({
        originalName: resume.originalname,
        fileName: resume.filename, // This is the timestamped saved name
        score: Math.floor(Math.random() * 100), // Example score
        matchedKeywords: keywords,
      });
    }

    // Return results with the actual saved filename
    res.json({ results });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Analysis failed" });
  }
};
