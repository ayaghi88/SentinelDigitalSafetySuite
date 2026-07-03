import { Incident } from "../types";

// Always returns true because checking is handled securely server-side
export const hasApiKey = () => true;

export const performOsintSearch = async (query: string) => {
  try {
    const response = await fetch("/api/osint", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query }),
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error || "OSINT check failed on server.");
    }

    return await response.json();
  } catch (error) {
    console.error("OSINT Search Error:", error);
    throw error;
  }
};

export const generatePoliceReport = async (incidents: Incident[], victimName: string, context: string) => {
  try {
    const response = await fetch("/api/report", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ incidents, victimName, context }),
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error || "Report generation failed on server.");
    }

    const data = await response.json();
    return data.text;
  } catch (error) {
    console.error("Report Generation Error:", error);
    throw error;
  }
};

export const analyzeIpAddress = async (ip: string) => {
  try {
    const response = await fetch("/api/ip", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ ip }),
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error || "IP analysis failed on server.");
    }

    const data = await response.json();
    return data.text;
  } catch (error) {
    console.error("IP Analysis Error:", error);
    throw error;
  }
};
