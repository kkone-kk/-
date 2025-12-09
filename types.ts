
export interface FabeItem {
  feature: string;
  advantage: string;
  benefit: string;
  evidence: string;
}

// New Interface for 12-Attribute Analysis
export interface DeepAnalysisAttribute {
  name: string; // e.g., "外观卖点", "材质卖点"
  content: string[]; // Bullet points
}

// New Interface for Value Dimensions
export interface ValueDimension {
  dimension: string; // "质量", "价格", "服务"
  content: string[];
}

export interface EastStrategy {
  scheme_name: string; // e.g. "方案一：极致舒适"
  emotion_type: string;
  emotion_rationale: string;
  amplification_visual: string;
  amplification_copy: string;
  story_star: {
    situation: string;
    task: string;
    action: string;
    result: string;
  };
  trigger_mechanism: string;
}

export interface Scenario {
  name: string;
  description: string;
  pain_point: string;
  selling_point_copy: string;
}

export interface ComplianceCheck {
  is_compliant: boolean;
  warnings: string[];
  suggestions: string[];
}

export interface MarketingPlan {
  product_name: string;
  usp_statement: string;
  target_audience_analysis: string;
  
  // New: 12 Attributes
  deep_analysis: DeepAnalysisAttribute[];
  
  // New: 3 Value Dimensions
  value_dimensions: ValueDimension[];
  
  // FABE (Keep as summary)
  fabe_analysis: FabeItem[];
  
  // Changed: Multiple Schemes
  emotional_schemes: EastStrategy[]; 
  
  scenarios: Scenario[];
  compliance: ComplianceCheck;
}

export interface ProductInput {
  productName: string;
  description: string;
  targetAudience: string;
  images: string[];
}
