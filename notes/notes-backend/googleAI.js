// googleAI.js
require("dotenv").config();

const { GoogleGenerativeAI } = require("@google/generative-ai");

// Debug: Check if API key is loaded
const apiKey = process.env.GEMINI_API_KEY;
// console.log("API Key loaded:", apiKey ? "Yes (length: " + apiKey.length + ")" : "No");
// console.log("First 10 chars:", apiKey ? apiKey.substring(0, 10) + "..." : "N/A");

if (!apiKey) {
  console.error("❌ ERROR: GEMINI_API_KEY is not set in environment variables!");
  process.exit(1);
}

// Initialize with API key from environment variable
const genAI = new GoogleGenerativeAI(apiKey);

module.exports = genAI;
