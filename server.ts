import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", service: "NexusMarket API Server" });
  });

  // AI Assistant Route for Ad Generators and Product Descriptions
  app.post("/api/ai-ad-generator", async (req, res) => {
    try {
      const { productName, targetAudience, campaignGoal } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey) {
        return res.json({
          adTitle: `Special Offer on ${productName || 'Featured Product'}!`,
          adDescription: `Don't miss out on amazing deals on ${productName || 'premium quality items'}. Limited time discount!`,
          callToAction: "Shop Now"
        });
      }

      const ai = new GoogleGenAI({ apiKey });
      const prompt = `You are a high-converting digital advertising copywriter for an e-commerce marketplace.
Generate a compelling advertisement headline (max 8 words), short ad body (max 25 words), and a call to action button text.
Product/Niche: ${productName || 'General Store Sale'}
Audience: ${targetAudience || 'General Shoppers'}
Goal: ${campaignGoal || 'Boost Sales & Clicks'}

Respond strictly in valid JSON format with keys: "adTitle", "adDescription", "callToAction".`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt
      });

      const rawText = response.text || "";
      const jsonMatch = rawText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return res.json(parsed);
      }

      res.json({
        adTitle: `Exclusive Deal: ${productName}`,
        adDescription: `Discover unmatched quality and premium performance with ${productName}. Shop today!`,
        callToAction: "Explore Deals"
      });
    } catch (err: any) {
      console.error("AI Ad Generator Error:", err);
      res.status(500).json({ error: "Failed to generate AI ad copy" });
    }
  });

  // Vite Middleware in Development vs Express Static in Production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`NexusMarket Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
