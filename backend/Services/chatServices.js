const genAI = require("../Config/gemini");
const { queryPinecone } = require("./embadddingService");

async function chatWithContext(message, useRAG = false) {
  let context = "";

  if (useRAG) {
    context = await queryPinecone(message);
  }

  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash-preview-05-20" });


  const prompt = context
    ? `Use this context to answer:\n${context}\n\nQuestion: ${message}`
    : message;

  const result = await model.generateContent(prompt);

  return result.response.text(); 
}

module.exports = chatWithContext;
