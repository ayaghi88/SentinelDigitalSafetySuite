import express, { Request, Response } from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

let aiInstance: GoogleGenAI | null = null;

function getGenAI(): GoogleGenAI {
  if (!aiInstance) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is required but is missing.");
    }
    aiInstance = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiInstance;
}

// Middleware to parse incoming JSON payloads
app.use(express.json());

// API route 1: OSINT Search
app.post("/api/osint", async (req: Request, res: Response): Promise<void> => {
  if (!process.env.GEMINI_API_KEY) {
    res.status(500).json({ error: "Gemini API key is not configured in environment variables." });
    return;
  }

  const { query } = req.body;
  if (!query) {
    res.status(400).json({ error: "Missing query parameter" });
    return;
  }

  try {
    const ai = getGenAI();
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Perform a comprehensive public records and safety check for: "${query}". 
      
      Focus on:
      1. Identifying if this is a known scam number, bot, or fraud entity.
      2. Public business listings or professional profiles.
      3. Any warnings or safety alerts associated with this query.
      4. Do NOT generate private addresses or doxxing information for private individuals. Focus on public footprint and safety verification.
      
      Format the output as a concise intelligence summary with a list of potential public sources found.`,
      config: {
        tools: [{ googleSearch: {} }],
        systemInstruction: "You are a Digital Safety & OSINT Analyst. Your goal is to help users identify threats, scams, and verify digital identities using ONLY public information. You do not engage in illegal doxxing or accessing private databases.",
      },
    });

    const text = response.text || "";
    const grounding = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

    res.json({ text, grounding });
  } catch (error: any) {
    console.error("OSINT Search Error:", error);
    res.status(500).json({ error: error.message || "An error occurred during OSINT check." });
  }
});

// API route 2: Report generation
app.post("/api/report", async (req: Request, res: Response): Promise<void> => {
  if (!process.env.GEMINI_API_KEY) {
    res.status(500).json({ error: "Gemini API key is not configured in environment variables." });
    return;
  }

  const { incidents, victimName, context } = req.body;
  if (!victimName) {
    res.status(400).json({ error: "Missing victimName parameter" });
    return;
  }

  const incidentList = incidents || [];
  const incidentText = incidentList.map((i: any) => 
    `- [${i.date || ''} ${i.time || ''}] Type: ${i.type || ''}. Description: ${i.description || ''}. Evidence: ${i.evidence || 'N/A'}`
  ).join('\n');

  try {
    const ai = getGenAI();
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Draft a formal police report / legal complaint for harassment/stalking on behalf of ${victimName}.
      
      Additional Context: ${context || ''}
      
      Incident Log:
      ${incidentText}
      
      The report should be professional, chronological, and clearly highlight the pattern of behavior to support legal action (e.g., restraining order, harassment filing).`,
    });

    res.json({ text: response.text || "" });
  } catch (error: any) {
    console.error("Report Generation Error in Server:", error);
    res.status(500).json({ error: error.message || "An error occurred while generating the report." });
  }
});

// API route 3: IP tracing/analysis
app.post("/api/ip", async (req: Request, res: Response): Promise<void> => {
  if (!process.env.GEMINI_API_KEY) {
    res.status(500).json({ error: "Gemini API key is not configured in environment variables." });
    return;
  }

  const { ip } = req.body;
  if (!ip) {
    res.status(400).json({ error: "Missing IP parameter" });
    return;
  }

  try {
    const ai = getGenAI();
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Analyze this IP address or domain: ${ip}. 
      Provide technical details such as probable ISP, geolocation (Country/Region only), and if it is associated with known proxies, VPNs, or botnets. 
      Do NOT provide precise residential addresses.`,
      config: {
        tools: [{ googleSearch: {} }],
      }
    });

    res.json({ text: response.text || "" });
  } catch (error: any) {
    console.error("IP Analysis Error:", error);
    res.status(500).json({ error: error.message || "An error occurred while tracing the IP address." });
  }
});

// Setup Vite middleware for Express
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
