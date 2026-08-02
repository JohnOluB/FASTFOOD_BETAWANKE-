import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json());

// Server-side Gemini AI client initialization
const getAiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is not configured");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
};

// API Routes
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", brand: "Fastfood Betawanke Osogbo" });
});

// Gemini Caption Generator Endpoint for Instagram & Social Media
app.post("/api/caption", async (req, res) => {
  try {
    const { dishName, promoType, targetAudience } = req.body;
    if (!dishName && !promoType) {
      return res.status(400).json({ error: "Dish name or promo details required" });
    }

    const ai = getAiClient();
    const prompt = `Act as the official social media manager for Fastfood Betawanke (@fastfood_betawanke), a famous fast food restaurant located at Ofatedo Road, along ebunoluwa school road Osogbo Ofatedo, Osogbo 232111, Osun, Nigeria.

Write an irresistible, energetic, appetite-stimulating Instagram caption for:
Subject / Dish / Promo: ${dishName || promoType}
Target Audience / Vibe: ${targetAudience || 'Osogbo food lovers, students, and workers'}

Strict Voice & Style Rules:
1. Speak in warm, highly energetic, authentic Nigerian Pidgin mixed with English and Yoruba Bukka culture terms.
2. Use phrases like "Chop beta food, feel beta!", "Ogunfe wey soft like pillow", "No go slacking", "Chop beta food".
3. Heavy emoji usage: 🍲, 🌶️, 🔥, 🍗, 🇳🇬, 🤤, ✨, 📦, 🛵.
4. Highlight local Osogbo landmarks like Ofatedo Road, Ebunoluwa School Road, Oke-Fia, UNIOSUN.
5. End with a bold Call-To-Action to order via WhatsApp (0906 968 7025 or link in bio) or visit the restaurant.
6. Provide 4-5 relevant trending food hashtags at the bottom (e.g. #FastfoodBetawanke #OsogboFoodie #AmalaInOsogbo #ChopBetaFood #OsunStateFood).`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are the creative, playful, pidgin-fluent brand voice strategist for Fastfood Betawanke in Osogbo, Nigeria.",
        temperature: 0.8,
      },
    });

    res.json({
      caption: response.text,
      success: true,
    });
  } catch (error: any) {
    console.error("Error generating caption:", error);
    res.status(500).json({
      error: error?.message || "Failed to generate AI caption",
      fallbackCaption: `Who give you permission to sleep on an empty stomach when hot ${req.body?.dishName || 'food'} wey soft pass pillow dey wait for you for Betawanke Osogbo?! 🍲🌶️🔥\n\nSlide into our WhatsApp or drop by Ofatedo Road, along Ebunoluwa School Road, Osogbo Ofatedo right now! 🇳🇬✨\n\n📲 Order via WhatsApp: 0906 968 7025\n\n#FastfoodBetawanke #OsogboFoodie #ChopBetaFood`,
    });
  }
});

// Vite middleware for development vs static build in production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Fastfood Betawanke Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
