const express = require("express");
const chatWithContext = require("../Services/chatServices");

const router = express.Router();

router.post("/chat", async (req, res, next) => {
  try {
    const { message, useRAG } = req.body;
    const reply = await chatWithContext(message, useRAG);
    res.json({ response: reply });
  } catch (err) {
    next(err);
  }
});

module.exports = router;

