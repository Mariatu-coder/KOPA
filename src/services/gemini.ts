import { GoogleGenAI, Type } from "@google/genai";
import { BusinessData, Dossier } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateDossier(data: BusinessData): Promise<Dossier> {
  const prompt = `
    Act as an expert Fintech Consultant and Small Business Credit Analyst. 
    Your goal is to build a 'Loan Readiness Dossier' for a local business in the ${data.industry} industry to secure a loan at the lowest possible market rate.

    Business Metrics:
    - Revenue: ${data.revenue}
    - Profit Margin: ${data.profitMargin}
    - Debt-to-Income Ratio: ${data.debtToIncome}

    Task 1: Financial Optimization. Analyze the metrics. Identify three specific ways to restructure this data to improve the business's 'Debt Service Coverage Ratio' (DSCR).
    Task 2: Risk Mitigation. Identify the top three perceived risks for a business in this sector. For each risk, suggest a 'Data-Driven Counter' that an AI risk model would recognize as a stabilizer.
    Task 3: Rate Negotiation Strategy. Provide a script for negotiating with a lender focusing on 'Tiered Pricing'. List specific performance milestones.
    Task 4: Alternative Funding. List three types of non-bank capital (e.g., Revenue-Based Financing or CDFIs) available for this specific industry that typically offer 'impact-based' discounts.

    Return the response in JSON format matching the following structure:
    {
      "financialOptimization": {
        "analysis": "string",
        "strategies": ["string", "string", "string"]
      },
      "riskMitigation": {
        "risks": [
          { "risk": "string", "counter": "string" },
          { "risk": "string", "counter": "string" },
          { "risk": "string", "counter": "string" }
        ]
      },
      "rateNegotiation": {
        "script": "string",
        "milestones": ["string", "string", "string"]
      },
      "alternativeFunding": {
        "options": [
          { "name": "string", "description": "string", "discountType": "string" },
          { "name": "string", "description": "string", "discountType": "string" },
          { "name": "string", "description": "string", "discountType": "string" }
        ]
      }
    }
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          financialOptimization: {
            type: Type.OBJECT,
            properties: {
              analysis: { type: Type.STRING },
              strategies: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["analysis", "strategies"]
          },
          riskMitigation: {
            type: Type.OBJECT,
            properties: {
              risks: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    risk: { type: Type.STRING },
                    counter: { type: Type.STRING }
                  },
                  required: ["risk", "counter"]
                }
              }
            },
            required: ["risks"]
          },
          rateNegotiation: {
            type: Type.OBJECT,
            properties: {
              script: { type: Type.STRING },
              milestones: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["script", "milestones"]
          },
          alternativeFunding: {
            type: Type.OBJECT,
            properties: {
              options: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    description: { type: Type.STRING },
                    discountType: { type: Type.STRING }
                  },
                  required: ["name", "description", "discountType"]
                }
              }
            },
            required: ["options"]
          }
        },
        required: ["financialOptimization", "riskMitigation", "rateNegotiation", "alternativeFunding"]
      }
    }
  });

  return JSON.parse(response.text);
}
