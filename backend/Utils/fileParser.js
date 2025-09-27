const fs = require("fs");

function extractText(filePath) {
  // For now only TXT files
  const content = fs.readFileSync(filePath, "utf-8");
  return content;
}

module.exports = { extractText };
