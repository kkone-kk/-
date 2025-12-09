
import React, { useState } from 'react';
import { MarketingPlan, FabeItem, Scenario, EastStrategy } from '../types';
import { CheckCircle, AlertTriangle, Lightbulb, Heart, Zap, Play, MessageSquare, Layers, Box, Star } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface ReportViewProps {
  plan: MarketingPlan;
}

// Translation map for fallback if API returns English keys but UI is Chinese
const KEY_TRANSLATIONS: Record<string, string> = {
  // 12 Attributes
  'Appearance': '外观',
  'Material': '材质',
  'Craftsmanship': '工艺',
  'Function': '功能功效',
  'Time': '时间',
  'Number': '数字',
  'Region': '地域',
  'Audience': '人群',
  'Expert': '专家',
  'Philosophy': '理念',
  'Concept': '概念',
  'Sentiment': '情怀',
  // 3 Dimensions
  'Quality': '质量',
  'Price': '价格',
  'Service': '服务'
};

const getLocalizedKey = (key: string, lang: string) => {
  if (lang === 'zh' && KEY_TRANSLATIONS[key]) {
    return KEY_TRANSLATIONS[key];
  }
  return key;
};

// Defensive helper to ensure array exists
const ensureArray = (arr: any) => Array.isArray(arr) ? arr : [];

const SectionTitle: React.FC<{ children: React.ReactNode; icon?: React.ReactNode }> = ({ children, icon }) => (
  <h3 className="text-xl font-serif text-skin-900 mb-6 flex items-center border-b border-skin-200 pb-3">
    {icon && <span className="mr-2 text-skin-600">{icon}</span>}
    {children}
  </h3>
);

const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`bg-white rounded-xl shadow-sm border border-skin-100 p-6 ${className}`}>
    {children}
  </div>
);

export const ReportView: React.FC<ReportViewProps> = ({ plan }) => {
  const { t, language } = useLanguage();
  const [activeSchemeIndex, setActiveSchemeIndex] = useState(0);

  if (!plan) return null;

  // Defensive check for emotional schemes
  const schemes = ensureArray(plan.emotional_schemes);
  const activeScheme = schemes[activeSchemeIndex] || schemes[0] || {};
  
  // Safe access for nested properties in activeScheme
  const storyStar = activeScheme.story_star || { situation: '', task: '', action: '', result: '' };

  return (
    <div className="space-y-12 animate-fade-in pb-12">
      
      {/* Header Summary */}
      <div className="bg-skin-800 text-skin-50 rounded-2xl p-8 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Heart size={120} />
        </div>
        <div className="relative z-10">
          <div className="text-xs font-bold tracking-widest uppercase mb-2 opacity-80">{t.reportTitle}</div>
          <h1 className="text-3xl font-serif mb-2">{plan.product_name || 'Product'}</h1>
          <p className="text-skin-200 italic font-light text-lg">"{plan.usp_statement}"</p>
          <div className="mt-6 flex flex-wrap gap-2">
             <span className="bg-white/20 px-3 py-1 rounded-full text-xs backdrop-blur-sm">
              {plan.target_audience_analysis?.slice(0, 50)}...
            </span>
          </div>
        </div>
      </div>

      {/* 1. Deep Analysis (12 Attributes) */}
      <section>
        <SectionTitle icon={<Layers size={20} />}>{t.deepAnalysisTitle}</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ensureArray(plan.deep_analysis).map((attr, idx) => (
            <Card key={idx} className="bg-skin-50/50 hover:bg-white transition-all">
              <h4 className="font-bold text-skin-800 mb-2 border-l-4 border-skin-600 pl-2">
                {getLocalizedKey(attr.name, language)}
              </h4>
              <ul className="list-disc list-inside space-y-1">
                {ensureArray(attr.content).map((line: string, i: number) => (
                  <li key={i} className="text-sm text-skin-600 leading-relaxed">{line}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </section>

      {/* 2. Value Dimensions */}
      <section>
        <SectionTitle icon={<Box size={20} />}>{t.valueDimensionsTitle}</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ensureArray(plan.value_dimensions).map((val, idx) => (
            <div key={idx} className="bg-gradient-to-br from-white to-skin-50 rounded-xl p-6 border border-skin-200 shadow-sm text-center">
              <div className="w-10 h-10 bg-skin-200 rounded-full flex items-center justify-center mx-auto mb-4 text-skin-800 font-bold">
                0{idx + 1}
              </div>
              <h4 className="font-serif text-lg font-bold text-skin-900 mb-4">
                {getLocalizedKey(val.dimension, language)}
              </h4>
              <ul className="space-y-2 text-left inline-block">
                {ensureArray(val.content).map((c: string, i: number) => (
                  <li key={i} className="text-sm text-skin-600 flex items-start gap-2">
                    <CheckCircle size={14} className="mt-1 shrink-0 text-skin-400" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Emotional Schemes (Multiple) */}
      <section>
        <div className="flex items-center justify-between mb-6 border-b border-skin-200 pb-3">
          <div className="flex items-center gap-2">
            <Heart size={20} className="text-skin-600" />
            <h3 className="text-xl font-serif text-skin-900">{t.schemesTitle}</h3>
          </div>
        </div>

        {/* Custom Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {schemes.map((scheme: EastStrategy, idx: number) => (
            <button
              key={idx}
              onClick={() => setActiveSchemeIndex(idx)}
              className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                activeSchemeIndex === idx 
                  ? 'bg-skin-800 text-white shadow-md' 
                  : 'bg-white text-skin-600 border border-skin-200 hover:bg-skin-50'
              }`}
            >
              {scheme.scheme_name || `${t.schemeTab1} ${idx + 1}`}
            </button>
          ))}
        </div>

        {/* Active Scheme Content */}
        <div className="bg-white rounded-2xl border border-skin-200 shadow-lg p-6 md:p-8 animate-fade-in relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-skin-300 to-skin-600"></div>
          
          <div className="mb-6">
            <h4 className="text-2xl font-serif text-skin-900 mb-2">{activeScheme.scheme_name}</h4>
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-bold uppercase tracking-wide">
              {activeScheme.emotion_type}
            </div>
            <p className="mt-4 text-skin-600 italic border-l-2 border-rose-200 pl-4">
              "{activeScheme.emotion_rationale}"
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
             {/* Left: EAST Details */}
             <div className="space-y-6">
               <div className="bg-skin-50 p-4 rounded-lg">
                 <div className="text-xs font-bold text-skin-400 uppercase tracking-wide mb-2">{t.visualDirection}</div>
                 <p className="text-sm text-skin-800">{activeScheme.amplification_visual}</p>
               </div>
               <div className="bg-skin-50 p-4 rounded-lg">
                 <div className="text-xs font-bold text-skin-400 uppercase tracking-wide mb-2">{t.copyKeywords}</div>
                 <p className="text-sm text-skin-800 font-serif italic">{activeScheme.amplification_copy}</p>
               </div>
               <div className="flex items-center gap-3 pt-2">
                  <Zap size={18} className="text-yellow-500" />
                  <div>
                    <span className="text-xs font-bold text-skin-400 uppercase block">{t.trigger}</span>
                    <span className="text-sm font-medium text-skin-900">{activeScheme.trigger_mechanism}</span>
                  </div>
               </div>
             </div>

             {/* Right: STAR Story */}
             <div className="border border-skin-100 rounded-xl p-5 shadow-sm">
                <h5 className="font-bold text-skin-800 mb-4 flex items-center gap-2">
                  <Star size={16} className="text-yellow-500" /> 
                  {t.starStory}
                </h5>
                <div className="space-y-4 relative pl-2">
                   {/* Vertical Line */}
                   <div className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-skin-200"></div>
                   
                   {[
                     { label: t.situation, text: storyStar.situation, color: 'bg-skin-400' },
                     { label: t.task, text: storyStar.task, color: 'bg-skin-400' },
                     { label: t.action, text: storyStar.action, color: 'bg-skin-600' },
                     { label: t.result, text: storyStar.result, color: 'bg-rose-400' }
                   ].map((item, i) => (
                     <div key={i} className="relative pl-6">
                       <div className={`absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border-2 border-white ${item.color}`}></div>
                       <p className="text-xs font-bold text-skin-500 uppercase">{item.label}</p>
                       <p className="text-sm text-skin-800 leading-snug">{item.text}</p>
                     </div>
                   ))}
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* 4. FABE Summary (Keeping as secondary reference) */}
      <section>
        <SectionTitle icon={<Lightbulb size={20} />}>{t.fabeTitle}</SectionTitle>
        <div className="grid grid-cols-1 gap-3">
          {ensureArray(plan.fabe_analysis).map((item: FabeItem, idx: number) => (
            <div key={idx} className="flex flex-col md:flex-row gap-4 bg-white border border-skin-100 p-4 rounded-lg hover:shadow-md transition-shadow">
               <div className="md:w-1/4">
                 <span className="text-xs font-bold text-skin-400 uppercase">0{idx + 1} / {t.feature}</span>
                 <p className="font-bold text-skin-800">{item.feature}</p>
               </div>
               <div className="md:w-3/4 grid md:grid-cols-3 gap-4">
                 <div>
                   <span className="text-xs text-skin-500 block">{t.advantage}</span>
                   <span className="text-sm">{item.advantage}</span>
                 </div>
                 <div>
                   <span className="text-xs text-rose-500 block">{t.benefit}</span>
                   <span className="text-sm font-medium text-skin-900">{item.benefit}</span>
                 </div>
                 <div>
                   <span className="text-xs text-skin-500 block">{t.evidence}</span>
                   <span className="text-xs text-skin-600">{item.evidence}</span>
                 </div>
               </div>
            </div>
          ))}
        </div>
      </section>

      {/* Scenarios */}
      <section>
        <SectionTitle icon={<Play size={20} />}>{t.scenarioTitle}</SectionTitle>
        <div className="grid md:grid-cols-2 gap-4">
          {ensureArray(plan.scenarios).map((scenario: Scenario, idx: number) => (
            <div key={idx} className="bg-white rounded-lg border border-skin-200 p-5 shadow-sm">
              <h4 className="font-bold text-skin-800 mb-1">{scenario.name}</h4>
              <p className="text-xs text-skin-500 mb-3">{scenario.description}</p>
              
              <div className="bg-skin-50 p-3 rounded mb-2">
                <div className="flex items-start gap-2">
                  <AlertTriangle size={14} className="text-skin-400 mt-0.5 shrink-0" />
                  <p className="text-sm text-skin-700">{scenario.pain_point}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-2">
                <MessageSquare size={14} className="text-rose-400 mt-1 shrink-0" />
                <p className="text-sm font-medium text-skin-900 italic">"{scenario.selling_point_copy}"</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Compliance */}
      {plan.compliance && (
        <section>
          <SectionTitle icon={<CheckCircle size={20} />}>{t.complianceTitle}</SectionTitle>
          <div className={`rounded-xl p-6 border ${plan.compliance.is_compliant ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
            <div className="flex items-center gap-2 mb-4">
              <div className={`w-3 h-3 rounded-full ${plan.compliance.is_compliant ? 'bg-green-500' : 'bg-red-500'}`}></div>
              <h4 className={`font-bold ${plan.compliance.is_compliant ? 'text-green-800' : 'text-red-800'}`}>
                {plan.compliance.is_compliant ? t.compliant : t.nonCompliant}
              </h4>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h5 className="text-xs font-bold uppercase tracking-wide mb-2 opacity-70">{t.warnings}</h5>
                <ul className="list-disc pl-4 space-y-1">
                  {ensureArray(plan.compliance.warnings).length > 0 ? (
                     ensureArray(plan.compliance.warnings).map((w, i) => <li key={i} className="text-sm">{w}</li>)
                  ) : <li className="text-sm text-green-700">No warnings detected.</li>}
                </ul>
              </div>
              <div>
                <h5 className="text-xs font-bold uppercase tracking-wide mb-2 opacity-70">{t.suggestions}</h5>
                 <ul className="list-disc pl-4 space-y-1">
                  {ensureArray(plan.compliance.suggestions).map((s, i) => <li key={i} className="text-sm">{s}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

    </div>
  );
};
