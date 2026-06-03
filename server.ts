import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '50mb' }));

// Gemini AI Setup
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// API Routes
app.post("/api/ai/generate", async (req, res) => {
  try {
    const { prompt, model = "gemini-3.5-flash", systemInstruction } = req.body;
    
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        systemInstruction,
      },
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini Error:", error);
    res.status(500).json({ error: error.message });
  }
});

// Pay-per-lecture M-Pesa Mock Escrow (Simplified for prototype)
app.post("/api/payments/stk-push", async (req, res) => {
  const { phoneNumber, amount } = req.body;
  // Mock STK Push response
  res.json({
    MerchantRequestID: "MOCK-" + Math.random().toString(36).substring(7),
    CheckoutRequestID: "MOCK-CH-" + Math.random().toString(36).substring(7),
    ResponseCode: "0",
    CustomerMessage: "Success. Request accepted for processing",
  });
});

// Vite Middleware for Dev, Static for Prod
async function setupVite() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }
}

setupVite().then(() => {
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`STUDIA Backend running on http://0.0.0.0:${PORT}`);
  });
});
