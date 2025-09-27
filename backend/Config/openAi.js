// const openai = require("openai");

// async function createEmbedding(text) {
//   const response = await openai.embeddings.create({
//     model: "text-embedding-3-small",
//     input: text,
//   });
//   return response.data[0].embedding;
// }


const OpenAI = require("openai");
require("dotenv").config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function createEmbedding(text) {
  const response = await openai.embeddings.create({
    model: "text-embedding-3-small", // cheaper + good quality
    input: text,
  });
  return response.data[0].embedding;
}

module.exports = { openai, createEmbedding };

