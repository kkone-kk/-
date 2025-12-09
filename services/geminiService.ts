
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
          name: { type: Type.STRING, description: "Name of attribute. MUST be in the requested Target Language (e.g. '外观' for Chinese, 'Appearance' for English)." },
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
          dimension: { type: Type.STRING, description: "Dimension Name. MUST be in the requested Target Language (e.g. '质量' for Chinese, 'Quality' for English)." },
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
  const isZh = language === 'zh';

  // Define lists based on language to ensure the model uses the correct terms for keys
  const attributesList = isZh 
    ? "外观, 材质, 工艺, 功能功效, 时间, 数字, 地域, 人群, 专家, 理念, 概念, 情怀"
    : "Appearance, Material, Craftsmanship, Function, Time, Number, Region, Audience, Expert, Philosophy, Concept, Sentiment";

  const dimensionsList = isZh
    ? "质量, 价格, 服务"
    : "Quality, Price, Service";

  const prompt = `
    ${METHODOLOGY_CONTEXT}
    
    Target Language: ${isZh ? 'Chinese (Simplified)' : 'English'}.
    
    Product Info:
    Name: ${input.productName}
    Description: ${input.description}
    Target Audience: ${input.targetAudience}
    
    TASK:
    1. Perform a 12-Attribute Deep Analysis.
       Required Attributes: ${attributesList}.
       IMPORTANT: The 'name' field in the JSON array MUST be in the Target Language (e.g. use '外观' not 'Appearance' if target is Chinese).

    2. Perform a 3-Value Dimension Analysis.
       Required Dimensions: ${dimensionsList}.
       IMPORTANT: The 'dimension' field in the JSON array MUST be in the Target Language (e.g. use '质量' not 'Quality' if target is Chinese).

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
