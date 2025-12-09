
import React, { useState, useEffect } from 'react';
import { InputSection } from './components/InputSection';
import { ReportView } from './components/ReportView';
import { generatePlan } from './services/geminiService';
import { MarketingPlan, ProductInput } from './types';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { Globe, Trash2 } from 'lucide-react';

const STORAGE_KEY_PLAN = 'douyin_ai_plan_v2';
const STORAGE_KEY_INPUT = 'douyin_ai_input_v2';

const AppContent: React.FC = () => {
  const { t, language, setLanguage } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<MarketingPlan | null>(null);
  const [initialInput, setInitialInput] = useState<ProductInput | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);

  // Validate loaded data structure to prevent white screen
  const isValidPlan = (p: any): boolean => {
    return p && 
           Array.isArray(p.deep_analysis) && 
           Array.isArray(p.emotional_schemes) &&
           Array.isArray(p.value_dimensions);
  };

  // Load from LocalStorage on mount
  useEffect(() => {
    try {
      const savedPlan = localStorage.getItem(STORAGE_KEY_PLAN);
      const savedInput = localStorage.getItem(STORAGE_KEY_INPUT);
      
      if (savedPlan) {
        const parsedPlan = JSON.parse(savedPlan);
        if (isValidPlan(parsedPlan)) {
          setPlan(parsedPlan);
        } else {
          console.warn("Saved plan incompatible with v2 version. Clearing.");
          localStorage.removeItem(STORAGE_KEY_PLAN);
        }
      }
      
      if (savedInput) {
        setInitialInput(JSON.parse(savedInput));
      }
    } catch (e) {
      console.error("Failed to load saved state", e);
      localStorage.removeItem(STORAGE_KEY_PLAN);
    }
  }, []);

  // Save to LocalStorage when plan changes
  useEffect(() => {
    if (plan) {
      try {
        localStorage.setItem(STORAGE_KEY_PLAN, JSON.stringify(plan));
      } catch (e) {
        console.warn("Plan too large to save to localStorage", e);
      }
    }
  }, [plan]);

  const handleGenerate = async (input: ProductInput) => {
    // Save input text fields immediately, but exclude images to prevent quota errors
    try {
      const inputToSave = { ...input, images: [] }; // Strip images for storage
      localStorage.setItem(STORAGE_KEY_INPUT, JSON.stringify(inputToSave));
    } catch (e) {
      console.warn("Failed to save input history", e);
    }
    
    setLoading(true);
    setPlan(null); // Clear previous plan to force loading state
    setError(null);
    try {
      const result = await generatePlan(input, language);
      setPlan(result);
    } catch (err: any) {
      setError(err.message || 'An error occurred. Please check your API key.');
    } finally {
      setLoading(false);
    }
  };

  const handleClearHistory = () => {
    localStorage.removeItem(STORAGE_KEY_PLAN);
    localStorage.removeItem(STORAGE_KEY_INPUT);
    setPlan(null);
    setInitialInput(undefined);
    // Reload page to clear input fields effectively or just reset state
    window.location.reload(); 
  };

  const toggleLanguage = () => {
    setLanguage(language === 'zh' ? 'en' : 'zh');
  };

  return (
    <div className="min-h-screen bg-skin-50 text-skin-900 font-sans selection:bg-rose-100">
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-skin-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-skin-800 rounded-lg flex items-center justify-center text-white font-serif font-bold text-lg">
              D
            </div>
            <span className="font-serif font-bold text-lg tracking-tight hidden sm:block">{t.title}</span>
            <span className="font-serif font-bold text-lg tracking-tight sm:hidden">Douyin AI</span>
          </div>
          
          <div className="flex items-center gap-4">
            {(plan || initialInput) && (
              <button 
                onClick={handleClearHistory}
                className="text-xs text-skin-400 hover:text-red-500 flex items-center gap-1 transition-colors"
                title={t.reset}
              >
                <Trash2 size={14} />
                <span className="hidden sm:inline">{t.reset}</span>
              </button>
            )}
            
            <button 
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-skin-100 hover:bg-skin-200 transition-colors text-sm font-medium text-skin-800"
            >
              <Globe size={16} />
              <span>{language === 'zh' ? 'EN' : '中文'}</span>
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm flex items-center justify-between animate-fade-in">
            <span>{error}</span>
            <button onClick={() => setError(null)} className="text-red-900 font-bold">&times;</button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left / Top: Input */}
          <div className={`lg:col-span-4 ${plan ? 'hidden lg:block' : 'lg:col-span-12 max-w-2xl mx-auto'}`}>
            <div className={`${plan ? 'sticky top-24' : ''}`}>
               {/* Force re-render of input section if initialInput changes from null to populated */}
               <InputSection 
                 key={initialInput ? 'loaded' : 'empty'} 
                 onSubmit={handleGenerate} 
                 isLoading={loading} 
                 initialValues={initialInput}
               />
            </div>
          </div>

          {/* Right / Bottom: Output */}
          <div className="lg:col-span-8">
            {loading && (
              <div className="h-96 flex flex-col items-center justify-center text-skin-400 space-y-4 animate-fade-in">
                <div className="w-16 h-16 border-4 border-skin-200 border-t-skin-600 rounded-full animate-spin"></div>
                <div className="text-center">
                  <p className="font-medium text-skin-800">{t.analyzing}</p>
                  <p className="text-xs">{t.analyzingShort}</p>
                </div>
              </div>
            )}
            
            {!loading && plan && <ReportView plan={plan} />}

            {!plan && !loading && (
              <div className="hidden lg:flex h-full items-center justify-center opacity-40">
                <div className="text-center space-y-4 max-w-md">
                   <div className="w-24 h-24 bg-skin-200 rounded-full mx-auto flex items-center justify-center text-skin-400 mb-4">
                     <span className="text-4xl font-serif">Ai</span>
                   </div>
                   <h3 className="text-xl font-serif text-skin-800">{t.readyTitle}</h3>
                   <p className="text-skin-600">{t.readyDesc}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
};

export default App;
