
import express from "express";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "20kb" }));

app.get("/api/health", (req, res) => {
  res.json({
    online: true,
    aiConfigured: Boolean(process.env.GEMINI_API_KEY)
  });
});

app.post("/api/chat", async (req, res) => {
  try {
    const { message, config = {} } = req.body;

    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({ error: "Message required" });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(503).json({ error: "AI not configured" });
    }

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY
    });

    const businessInfo = `
Business: ${String(config.businessName || "My Business").slice(0, 150)}
Services: ${String(config.services || "").slice(0, 2000)}
Pricing: ${String(config.pricing || "").slice(0, 2000)}
Contact: ${String(config.contact || "").slice(0, 1000)}
FAQs: ${String(config.faqs || "").slice(0, 3000)}
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: `
You are Hashir AI Support.

Answer customers politely and clearly.
Use only the confirmed business information below.
Never invent prices, services or contact details.
If information is missing, say you don't know.

${businessInfo}

Customer question: ${message.trim().slice(0, 2000)}
`
    });

    res.json({
      reply: response.text || "Sorry, please try again."
    });

  } catch (error) {
    console.error("AI error:", error.message);
    res.status(500).json({
      error: "AI service temporarily unavailable."
    });
  }
});

app.listen(PORT, () => {
  console.log(`Hashir AI Support running on port ${PORT}`);
});
