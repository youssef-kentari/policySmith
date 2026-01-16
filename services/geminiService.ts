
import { GoogleGenAI, Type } from "@google/genai";
import { PolicyAnalysis, EvaluationResult } from "../types";

/**
 * Helper to call Gemini with exponential backoff for 429 errors
 */
async function callWithRetry(fn: () => Promise<any>, maxRetries = 3): Promise<any> {
  let lastError: any;
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error: any) {
      lastError = error;
      const isQuotaError = error?.message?.includes('429') || error?.status === 429 || error?.message?.includes('Quota exceeded');
      if (isQuotaError && i < maxRetries - 1) {
        const delay = Math.pow(2, i) * 2000; // 2s, 4s, 8s...
        console.warn(`Quota exceeded. Retrying in ${delay}ms... (Attempt ${i + 1}/${maxRetries})`);
        await new Promise(resolve => setTimeout(resolve, delay));
        continue;
      }
      throw error;
    }
  }
  throw lastError;
}

const POLICY_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING },
    version: { type: Type.STRING },
    scope: { type: Type.STRING },
    rules: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          conditions: { type: Type.ARRAY, items: { type: Type.STRING } },
          exceptions: { type: Type.ARRAY, items: { type: Type.STRING } },
          consequences: { type: Type.STRING }
        },
        required: ["id", "title", "description", "conditions", "exceptions"]
      }
    },
    ambiguities: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          phrase: { type: Type.STRING },
          issue: { type: Type.STRING },
          suggestion: { type: Type.STRING }
        }
      }
    },
    conflicts: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          ruleIds: { type: Type.ARRAY, items: { type: Type.STRING } },
          description: { type: Type.STRING }
        }
      }
    },
    missingDefinitions: { type: Type.ARRAY, items: { type: Type.STRING } }
  },
  required: ["title", "scope", "rules", "ambiguities", "conflicts", "missingDefinitions"]
};

const EVALUATION_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    status: { type: Type.STRING, description: "COMPLIANT, NON_COMPLIANT, INDETERMINATE, or NOT_APPLICABLE" },
    overallScore: { type: Type.NUMBER, description: "0 to 100 compliance score" },
    explanation: { type: Type.STRING },
    findings: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          ruleId: { type: Type.STRING },
          assessment: { type: Type.STRING },
          isCompliant: { type: Type.BOOLEAN }
        }
      }
    }
  },
  required: ["status", "overallScore", "explanation", "findings"]
};

export const analyzePolicy = async (text: string): Promise<PolicyAnalysis> => {
  return callWithRetry(async () => {
    // Create new instance to ensure fresh API key context if needed
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    const response = await ai.models.generateContent({
      // Switching to gemini-3-flash-preview as default for better quota availability
      model: 'gemini-3-flash-preview', 
      contents: `Extract the structural logic from this policy document. 
      Identify all rules, conditions, and exceptions. 
      Critically analyze for ambiguities, conflicting clauses, and missing terms.
      
      POLICY TEXT:
      ${text}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: POLICY_SCHEMA,
        thinkingConfig: { thinkingBudget: 0 } // Flash performs better with specific thinking disabled for extraction tasks
      },
    });

    if (!response.text) throw new Error("Empty response from AI engine.");
    return JSON.parse(response.text);
  });
};

export const evaluateScenario = async (policy: PolicyAnalysis, scenario: string): Promise<EvaluationResult> => {
  return callWithRetry(async () => {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Acting as a compliance engine, evaluate the following scenario against the provided policy logic.
      
      POLICY LOGIC:
      ${JSON.stringify(policy)}
      
      SCENARIO:
      ${scenario}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: EVALUATION_SCHEMA,
        thinkingConfig: { thinkingBudget: 0 }
      },
    });

    if (!response.text) throw new Error("Empty response from AI engine during evaluation.");
    return JSON.parse(response.text);
  });
};
