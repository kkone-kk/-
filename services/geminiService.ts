
import { GoogleGenAI, Type } from "@google/genai";
import { METHODOLOGY_CONTEXT, SYSTEM_INSTRUCTION } from "../constants";
import { MarketingPlan, ProductInput } from "../types";

// Helper to clean base64 string
const cleanBase64 = (base64: string) => {
  return base64.replace(/^data:image\/(png|jpg|jpeg|webp);base64,/, "");
};

const marketingPlanSchema = {
  type: Type.OBJECT,
  properties: {
    product_name: { type: Type.STRING },
    usp_statement: { type: Type.STRING },
    target_audience_analysis: { type: Type.STRING },
    
    // 12 Attributes
    deep_analysis: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: "Name of attribute (e.g. Appearance, Material)" },
          content: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of bullet points" }
        }
      }
    },

    // 3 Value Dimensions
    value_dimensions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          dimension: { type: Type.STRING, description: "Quality, Price, or Service" },
          content: { type: Type.ARRAY, items: { type: Type.STRING } }
        }
      }
    },

    fabe_analysis: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          feature: { type: Type.STRING },
          advantage: { type: Type.STRING },
          benefit: { type: Type.STRING },
          evidence: { type: Type.STRING },
        },
      },
    },

    // Multiple Emotional Schemes
    emotional_schemes: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          scheme_name: { type: Type.STRING, description: "Creative name for this strategy" },
          emotion_type: { type: Type.STRING },
          emotion_rationale: { type: Type.STRING },
          amplification_visual: { type: Type.STRING },
          amplification_copy: { type: Type.STRING },
          story_star: {
            type: Type.OBJECT,
            properties: {
              situation: { type: Type.STRING },
              task: { type: Type.STRING },
              action: { type: Type.STRING },
              result: { type: Type.STRING },
            },
          },
          trigger_mechanism: { type: Type.STRING },
        }
      }
    },

    scenarios: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          description: { type: Type.STRING },
          pain_point: { type: Type.STRING },
          selling_point_copy: { type: Type.STRING },
        },
      },
    },
    compliance: {
      type: Type.OBJECT,
      properties: {
        is_compliant: { type: Type.BOOLEAN },
        warnings: { type: Type.ARRAY, items: { type: Type.STRING } },
        suggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
      },
    },
  },
  required: [
    "product_name", 
    "usp_statement", 
    "target_audience_analysis", 
    "deep_analysis", 
    "value_dimensions", 
    "fabe_analysis", 
    "emotional_schemes", 
    "scenarios", 
    "compliance"
  ],
};

export const generatePlan = async (input: ProductInput, language: 'zh' | 'en'): Promise<MarketingPlan> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `
    ${METHODOLOGY_CONTEXT}
    
    Target Language: ${language === 'zh' ? 'Chinese (Simplified)' : 'English'}.
    
    Product Info:
    Name: ${input.productName}
    Description: ${input.description}
    Target Audience: ${input.targetAudience}
    
    TASK:
    1. Perform a 12-Attribute Deep Analysis (Appearance, Material, Craftsmanship, Function, Time, Number, Region, Audience, Expert, Philosophy, Concept, Sentiment).
    2. Perform a 3-Value Dimension Analysis (Quality, Price, Service).
    3. Create 3 DISTINCT Emotional Marketing Schemes (e.g., one focused on physical comfort, one on social confidence, one on lifestyle philosophy).
    
    Generate the JSON strictly.
  `;

  // Construct parts
  const parts: any[] = [{ text: prompt }];
  
  if (input.images && input.images.length > 0) {
    input.images.forEach(img => {
      parts.push({
        inlineData: {
          mimeType: "image/jpeg",
          data: cleanBase64(img),
        },
      });
    });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [{ parts }],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: marketingPlanSchema,
      },
    });

    if (response.text) {
      const parsed = JSON.parse(response.text);
      // Basic validation to ensure structure exists
      if (!parsed.deep_analysis || !parsed.emotional_schemes) {
        throw new Error("Incomplete data generated. Please try again.");
      }
      return parsed as MarketingPlan;
    } else {
      throw new Error("No response text generated.");
    }
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
