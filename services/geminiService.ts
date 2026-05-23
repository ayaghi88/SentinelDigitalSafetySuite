import { GoogleGenAI, Type } from "@google/genai";
import { Incident } from "../types";

const apiKey = process.env.API_KEY || '';

// Helper to check if API key is present
export const hasApiKey = () => !!apiKey;

const ai = new GoogleGenAI({ apiKey });

export const performOsintSearch = async (query: string) => {
  if (!apiKey) throw new Error("API Key not found");

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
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

    const text = response.text;
    const grounding = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    
    return { text, grounding };
  } catch (error) {
    console.error("OSINT Search Error:", error);
    throw error;
  }
};

export const generatePoliceReport = async (incidents: Incident[], victimName: string, context: string) => {
  if (!apiKey) throw new Error("API Key not found");

  const incidentText = incidents.map(i => 
    `- [${i.date} ${i.time}] Type: ${i.type}. Description: ${i.description}. Evidence: ${i.evidence || 'N/A'}`
  ).join('\n');

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Draft a formal police report / legal complaint for harassment/stalking on behalf of ${victimName}.
      
      Additional Context: ${context}
      
      Incident Log:
      ${incidentText}
      
      The report should be professional, chronological, and clearly highlight the pattern of behavior to support legal action (e.g., restraining order, harassment filing).`,
    });

    return response.text;
  } catch (error) {
    console.error("Report Generation Error:", error);
    throw error;
  }
};

export const analyzeIpAddress = async (ip: string) => {
    if (!apiKey) throw new Error("API Key not found");

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Analyze this IP address or domain: ${ip}. 
            Provide technical details such as probable ISP, geolocation (Country/Region only), and if it is associated with known proxies, VPNs, or botnets. 
            Do NOT provide precise residential addresses.`,
            config: {
                tools: [{ googleSearch: {} }],
            }
        });
        return response.text;
    } catch (error) {
        console.error("IP Analysis Error:", error);
        throw error;
    }
}
