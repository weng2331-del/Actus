
import { GoogleGenAI, Type } from "@google/genai";
import { PROMPT_TEMPLATES } from "./promptTemplates";

export class GeminiService {
  /**
   * Predicts job duration using high-fidelity spatial prompts
   */
  async estimateDuration(address: string, serviceType: string): Promise<any> {
    try {
      // Create a new instance right before making an API call to ensure it uses the latest key
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Analyze: Service: ${serviceType}, Address: ${address}.`,
        config: {
          systemInstruction: PROMPT_TEMPLATES.DURATION_ESTIMATOR.system,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              base_minutes: { type: Type.NUMBER },
              logistics_buffer: { type: Type.NUMBER },
              total_estimate: { type: Type.NUMBER },
              friction_notes: { type: Type.STRING }
            },
            required: ["base_minutes", "logistics_buffer", "total_estimate", "friction_notes"]
          }
        }
      });
      return JSON.parse(response.text || '{}');
    } catch (e) {
      return { total_estimate: 120, friction_notes: "Standard RM fallback applied." };
    }
  }

  /**
   * Checks address for cleaner-readiness
   */
  async clarifyAddress(rawAddress: string): Promise<any> {
    try {
      // Create a new instance right before making an API call to ensure it uses the latest key
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Input Address: "${rawAddress}"`,
        config: {
          systemInstruction: PROMPT_TEMPLATES.ADDRESS_CLARIFIER.system,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              is_ready: { type: Type.BOOLEAN },
              clarity_score: { type: Type.NUMBER },
              deficiencies: { type: Type.ARRAY, items: { type: Type.STRING } },
              suggested_fix: { type: Type.STRING }
            },
            required: ["is_ready", "clarity_score", "deficiencies", "suggested_fix"]
          }
        }
      });
      return JSON.parse(response.text || '{}');
    } catch (e) {
      return { is_ready: true, deficiencies: [] };
    }
  }

  /**
   * Professional arrival communication generator
   */
  async getArrivalSuggestions(customerName: string, etaMinutes: number): Promise<string[]> {
    try {
      // Create a new instance right before making an API call to ensure it uses the latest key
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Generate 3 variations (Professional, Friendly, Brief) for cleaner arrival. Member: ${customerName}, ETA: ${etaMinutes} mins.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        }
      });
      return JSON.parse(response.text || '[]');
    } catch (e) {
      return [`Hi ${customerName}, I'll be there in ${etaMinutes} mins!`];
    }
  }

  /**
   * Advanced geo-spatial anomaly detection
   */
  async detectGeoAnomaly(jobLat: number, jobLng: number, actualLat: number, actualLng: number): Promise<any> {
    try {
      // Create a new instance right before making an API call to ensure it uses the latest key
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Target: [${jobLat}, ${jobLng}], Actual: [${actualLat}, ${actualLng}]`,
        config: {
          systemInstruction: PROMPT_TEMPLATES.GEO_ANOMALY_DETECTOR.system,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              status: { type: Type.STRING },
              displacement_meters: { type: Type.NUMBER },
              probability_of_drift: { type: Type.NUMBER },
              recommendation: { type: Type.STRING }
            },
            required: ["status", "displacement_meters", "probability_of_drift", "recommendation"]
          }
        }
      });
      return JSON.parse(response.text || '{}');
    } catch (e) {
      return { status: "VALID", recommendation: "Automatic pass due to service error." };
    }
  }

  async generateSafetyTips(serviceType: string): Promise<string[]> {
    try {
      // Create a new instance right before making an API call to ensure it uses the latest key
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Generate 5 safety tips for a ${serviceType} job in Malaysia. JSON array.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: { type: Type.ARRAY, items: { type: Type.STRING } }
        }
      });
      return JSON.parse(response.text || '[]');
    } catch (error) {
      return ["Standard safety protocols apply."];
    }
  }

  async generateSalesInsight(revenue: number, jobs: number): Promise<string> {
    try {
      // Create a new instance right before making an API call to ensure it uses the latest key
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Analyst insight: RM ${revenue} revenue, ${jobs} jobs in Malaysia. 2 sentences.`,
      });
      return response.text || "Revenue performance is stable.";
    } catch (error) {
      return "Stable performance.";
    }
  }

  /**
   * Refines legal text using Gemini
   */
  async refineLegalText(text: string): Promise<string> {
    try {
      // Create a new instance right before making an API call to ensure it uses the latest key
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Refine and professionalize the following Terms of Service for a cleaning company in Malaysia. Ensure it remains legally sound and clear: ${text}`,
        config: {
          systemInstruction: "You are a legal assistant specializing in Malaysian service industry contracts. Refine the text to be professional, clear, and compliant.",
        }
      });
      return response.text || text;
    } catch (e) {
      return text;
    }
  }
}

export const geminiService = new GeminiService();
