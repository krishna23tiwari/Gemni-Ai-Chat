const express = require("express");
const multer = require("multer");
const fs = require("fs");
const { extractText } = require("../Utils/fileParser");
const { storeInPinecone } = require("../Services/embadddingService");

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/upload", upload.single("file"), async (req, res, next) => {
  try {
    const content = extractText(req.file.path);
    await storeInPinecone(req.file.filename, content);
    fs.unlinkSync(req.file.path); // remove temp file
    res.json({ success: true, message: "File saved and embedded in Pinecone." });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
