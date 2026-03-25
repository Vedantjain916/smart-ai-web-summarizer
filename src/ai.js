import { pipeline } from '@xenova/transformers';
import { db } from './db';
import { GoogleGenerativeAI } from '@google/generative-ai';

// --- AI Models ---
let genAI;
let model;

chrome.storage.sync.get('apiKey', (data) => {
  if (data.apiKey) {
    genAI = new GoogleGenerativeAI(data.apiKey);
    model = genAI.getGenerativeModel({ model: 'gemini-pro'});
  }
});

// Function to chunk text into smaller segments
export const chunkText = (text, chunkSize = 512) => {
  const chunks = [];
  for (let i = 0; i < text.length; i += chunkSize) {
    chunks.push(text.substring(i, i + chunkSize));
  }
  return chunks;
};

// Function to generate embeddings for text chunks
export const generateEmbeddings = async (chunks) => {
  const extractor = await pipeline('feature-extraction', 'Xenova/all-MiniLM-L6-v2');
  const embeddings = await extractor(chunks, { pooling: 'mean', normalize: true });
  return embeddings.tolist();
};

// Function to calculate cosine similarity between two vectors
const cosineSimilarity = (vecA, vecB) => {
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }
  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
};

// Function to find the most similar text chunks to a query
export const findSimilarChunks = async (queryEmbedding, topK = 3) => {
  const allEmbeddings = await db.embeddings.toArray();
  const similarities = allEmbeddings.map((item) => ({
    ...item,
    similarity: cosineSimilarity(queryEmbedding, item.embedding),
  }));

  similarities.sort((a, b) => b.similarity - a.similarity);

  return similarities.slice(0, topK);
};

// Function to generate content using the Gemini API
export const generateContent = async (prompt) => {
  if (!model) {
    return 'API key not set. Please set it in the settings tab.';
  }
  const result = await model.generateContent(prompt);
  const response = await result.response;
  return response.text();
};
