// const genAI = require("../Config/gemini");
// const pineconeIndex = require("../Config/pinecone");

// async function createEmbedding(text) {
//   const model = genAI.getGenerativeModel({ model: "embedding-001" });
//   console.log(`>>>model>>>>`, model)

//   const result = await model.embedContent(text);
//   console.log(`>>>res>>>`, result)
//   return result.embedding.values;
// }

// async function storeInPinecone(id, text) {
//   const vector = await createEmbedding(text);
//   await pineconeIndex.upsert({
//     vectors: [
//       {
//         id: id,
//         values: vector,
//         metadata: { text },
//       },
//     ],
//   });
// }

// async function queryPinecone(query, topK = 3) {
//   const vector = await createEmbedding(query);
//   const results = await pineconeIndex.query({
//     vector,
//     topK,
//     includeMetadata: true,
//   });

//   return results.matches.map((m) => m.metadata.text).join("\n");
// }

// module.exports = { storeInPinecone, queryPinecone };



const { createEmbedding } = require("../Config/openAi"); 
const pineconeIndex = require("../Config/pinecone");

async function storeInPinecone(id, text) {
  const vector = await createEmbedding(text);  
  await pineconeIndex.upsert({
    vectors: [
      {
        id: id,
        values: vector,
        metadata: { text },
      },
    ],
  });
}

async function queryPinecone(query, topK = 3) {
  const vector = await createEmbedding(query);
  const results = await pineconeIndex.query({
    vector,
    topK,
    includeMetadata: true,
  });

  return results.matches.map((m) => m.metadata.text).join("\n");
}

module.exports = { storeInPinecone, queryPinecone };
