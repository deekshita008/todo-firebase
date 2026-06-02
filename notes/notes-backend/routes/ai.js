const express = require("express");
const router = express.Router();
const genAI = require("../googleAI"); // import service account client
const authMiddleware = require("../middleware/auth");

// async function test() {
//   try {
//     // Try the specific models requested
//     const modelNames = [
//       "gemini-2.5-flash",
//       "gemini-3-pro"
//     ];
    
//     for (const modelName of modelNames) {
//       try {
//         console.log(`Trying model: ${modelName}...`);
//         const model = genAI.getGenerativeModel({ model: modelName });
//         const result = await model.generateContent("Say hello");
//         console.log(`✅ SUCCESS with model: ${modelName}`);
//         console.log("Response:", result.response.text());
//         break; // Stop after first success
//       } catch (err) {
//         console.log(`❌ Failed with ${modelName}:`, err.message);
//       }
//     }
//   } catch (err) {
//     console.error("All tests failed:", err.message);
//   }
// }

// test();

router.post("/summarize", authMiddleware, async (req, res) => {
  try {
    const { content } = req.body;
    if (!content || content.trim().length === 0) {
      return res.status(400).json({ message: "No content to summarize" });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash-lite" });

    const prompt = `
Summarize the following note in 3–5 concise bullet points:

${content}
`;

    const result = await model.generateContent(prompt);

    res.json({ summary: result.response.text() });
  } catch (error) {
    console.error("Gemini error:", error);
    // log full error for debugging
    console.error(error.response?.data || error.message || error);
    res.status(500).json({ message: "AI summarization failed" });
  }
});

module.exports = router;
