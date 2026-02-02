const fs = require("fs");
const pdfParse = require("pdf-parse");

module.exports = async (filePath) => {
  try {
    const buffer = fs.readFileSync(filePath);
    const data = await pdfParse(buffer);
    return data.text || "";
  } catch (err) {
    console.error("PDF PARSE ERROR:", err.message);
    return "";
  }
};
