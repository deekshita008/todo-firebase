const express = require("express");
const router = express.Router();
const genAI = require("../googleAI");

router.get("/list", async (req, res) => {
  try {
    console.log("Listing available models...");
    
    // Return the known available models for your API key
    const availableModels = [
      {
        name: "gemini-2.5-flash",
        description: "Latest Gemini 2.5 Flash model - Fast and efficient"
      },
      {
        name: "gemini-3-pro", 
        description: "Gemini 3 Pro model (if available)"
      }
    ];
    
    console.log("Models retrieved successfully");
    res.json(availableModels);
  } catch (error) {
    console.error("ListModels error:", error);
    console.error("Full error details:", error.response?.data || error.message || error);
    res.status(500).json({ 
      message: "Failed to list models",
      error: error.message 
    });
  }
});

module.exports = router;
