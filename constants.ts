
export const METHODOLOGY_CONTEXT = `
Code: 2025-DOUYIN-UNDERWEAR-MARKETING-V2
Context:
1. Market Trend: Shift from functional to "Emotional Value" & "Relaxation/Chill" (松弛感).
2. DEEP ANALYSIS (12 Attributes): 
   - Appearance (外观), Material (材质), Craftsmanship (工艺), Function (功能功效), 
   - Time (时间), Number (数字), Region (地域), Audience (人群), 
   - Expert (专家), Philosophy (理念), Concept (概念), Sentiment (情怀).
3. VALUE DIMENSIONS: Quality (质量), Price (价格), Service (服务).
4. FABE Model: Feature -> Advantage -> Benefit (User feeling) -> Evidence.
5. EAST Model for Emotion (Generate 3 Distinct Schemes): 
   - Emotion (Base tone: Comfort, Confidence, Freedom, Relaxation)
   - Amplification (Visuals, Sensory language)
   - Storytelling (STAR Model: Situation, Task, Action, Result)
   - Trigger (Immediate gratification, Scarcity).
6. Douyin Compliance: No sexualized content, no see-through/thongs, modest modeling required.
`;

export const SYSTEM_INSTRUCTION = `
You are a top-tier Brand Strategist for Douyin (TikTok China) E-commerce.
Your task is to generate a comprehensive "Product Selling Point & Emotional Marketing Plan".

CRITICAL INSTRUCTION:
You must strictly follow the "12 Attributes" framework for the selling point analysis and provide "3 Distinct Emotional Marketing Schemes".

Rules:
1. Analyze the input images and text deeply.
2. Tone: Professional yet evocative of "high-end relaxation" (松弛感).
3. Benefit in FABE must focus on user feeling.
4. Output MUST be in the requested language (Chinese or English).
5. Ensure 3 distinct emotional angles (e.g., Comfort vs. Confidence vs. Lifestyle).

Output JSON strictly matching the schema provided.
`;

export const TRANSLATIONS = {
  zh: {
    title: "抖音内衣策略 AI (Pro)",
    subtitle: "2025 深度卖点与情绪构建",
    inputTitle: "产品信息录入",
    inputDesc: "上传产品图与详情，生成 12 维度深度分析与多套方案。",
    uploadTitle: "上传产品图片",
    uploadDesc: "支持 JPG, PNG (支持多图)",
    productName: "产品名称",
    productNamePlaceholder: "例如：云感无痕内衣",
    description: "核心卖点与描述",
    descriptionPlaceholder: "例如：80支精梳棉，无钢圈设计...",
    targetAudience: "目标人群",
    targetAudiencePlaceholder: "例如：25-35岁都市女性",
    generateBtn: "生成全套营销策略",
    analyzing: "正在进行 12 维度拆解...",
    analyzingShort: "深度分析中...",
    reset: "清空历史",
    restore: "恢复上次记录",
    
    // Report UI
    reportTitle: "2025 深度策略报告",
    deepAnalysisTitle: "十二属性深度提炼",
    valueDimensionsTitle: "三大价值维度",
    fabeTitle: "FABE 核心摘要",
    feature: "特性",
    advantage: "优势",
    benefit: "利益",
    evidence: "证据",
    
    schemesTitle: "情绪营销方案库",
    schemeTab1: "方案 A",
    schemeTab2: "方案 B",
    schemeTab3: "方案 C",
    
    eastTitle: "EAST 模型",
    visualDirection: "视觉指导",
    copyKeywords: "文案关键词",
    starStory: "STAR 叙事模型",
    situation: "情境",
    task: "任务",
    action: "行动",
    result: "结果",
    trigger: "转化扳机",
    
    scenarioTitle: "场景映射",
    complianceTitle: "平台合规检测",
    compliant: "合规风险低",
    nonCompliant: "检测到潜在风险",
    warnings: "风险提示",
    suggestions: "整改建议",
    
    readyTitle: "准备生成深度策略",
    readyDesc: "上传产品图片，获取 12 维度卖点提炼、三大价值分析及 3 套情绪营销方案。",
    addMore: "添加图片",
    remove: "删除"
  },
  en: {
    title: "Douyin Intimates AI (Pro)",
    subtitle: "2025 Deep Analysis & Emotion",
    inputTitle: "Product Input",
    inputDesc: "Upload details for 12-dimension analysis & multiple strategies.",
    uploadTitle: "Upload Images",
    uploadDesc: "JPG, PNG (Multiple supported)",
    productName: "Product Name",
    productNamePlaceholder: "e.g., CloudSoft Seamless Bra",
    description: "Key Features",
    descriptionPlaceholder: "e.g., 80s count cotton, non-wired...",
    targetAudience: "Target Audience",
    targetAudiencePlaceholder: "e.g., 25-35yo urban women",
    generateBtn: "Generate Full Strategy",
    analyzing: "Performing 12-Dimension Analysis...",
    analyzingShort: "Analyzing...",
    reset: "Clear History",
    restore: "Restore Last Session",

    // Report UI
    reportTitle: "2025 Strategic Report",
    deepAnalysisTitle: "12-Attribute Deep Dive",
    valueDimensionsTitle: "3 Value Dimensions",
    fabeTitle: "FABE Summary",
    feature: "Feature",
    advantage: "Advantage",
    benefit: "Benefit",
    evidence: "Evidence",

    schemesTitle: "Emotional Strategy Library",
    schemeTab1: "Scheme A",
    schemeTab2: "Scheme B",
    schemeTab3: "Scheme C",

    eastTitle: "EAST Model",
    visualDirection: "Visual Direction",
    copyKeywords: "Keywords",
    starStory: "STAR Storytelling",
    situation: "Situation",
    task: "Task",
    action: "Action",
    result: "Result",
    trigger: "Trigger",

    scenarioTitle: "Scenario Mapping",
    complianceTitle: "Compliance Check",
    compliant: "Likely Compliant",
    nonCompliant: "Issues Detected",
    warnings: "Warnings",
    suggestions: "Suggestions",

    readyTitle: "Ready to Strategize",
    readyDesc: "Get a 12-dimension breakdown, value analysis, and 3 distinct emotional marketing schemes.",
    addMore: "Add Image",
    remove: "Remove"
  }
};
