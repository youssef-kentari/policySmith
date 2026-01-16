
import React, { useState } from 'react';
import { AppState, PolicyAnalysis, EvaluationResult } from './types';
import { analyzePolicy, evaluateScenario } from './services/geminiService';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import PolicyInput from './components/PolicyInput';
import AnalysisDashboard from './components/AnalysisDashboard';
import ScenarioEvaluator from './components/ScenarioEvaluator';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    rawText: '',
    isAnalyzing: false,
    analysis: null,
    scenarios: []
  });

  const [activeTab, setActiveTab] = useState<'input' | 'analysis' | 'scenarios'>('input');
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (text: string) => {
    setState(prev => ({ ...prev, rawText: text, isAnalyzing: true }));
    setError(null);
    try {
      const result = await analyzePolicy(text);
      setState(prev => ({ ...prev, analysis: result, isAnalyzing: false }));
      setActiveTab('analysis');
    } catch (err: any) {
      console.error("Analysis failed", err);
      setState(prev => ({ ...prev, isAnalyzing: false }));
      
      let msg = "Analysis failed. ";
      if (err?.message?.includes('429') || err?.message?.includes('Quota')) {
        msg += "Quota reached for the current model. Please wait a minute and try again.";
      } else {
        msg += "An unexpected error occurred. Check the browser console.";
      }
      setError(msg);
    }
  };

  const handleEvaluate = async (scenarioText: string) => {
    if (!state.analysis) return;

    const newScenarioIdx = state.scenarios.length;
    setState(prev => ({
      ...prev,
      scenarios: [...prev.scenarios, { input: scenarioText, result: null, isEvaluating: true }]
    }));

    try {
      const result = await evaluateScenario(state.analysis, scenarioText);
      setState(prev => {
        const updatedScenarios = [...prev.scenarios];
        updatedScenarios[newScenarioIdx] = { ...updatedScenarios[newScenarioIdx], result, isEvaluating: false };
        return { ...prev, scenarios: updatedScenarios };
      });
    } catch (err: any) {
      console.error("Evaluation failed", err);
      setState(prev => {
        const updatedScenarios = [...prev.scenarios];
        updatedScenarios[newScenarioIdx] = { ...updatedScenarios[newScenarioIdx], isEvaluating: false };
        return { ...prev, scenarios: updatedScenarios };
      });
      
      if (err?.message?.includes('429')) {
        alert("Compliance check failed due to rate limiting. Please wait a moment.");
      }
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        hasAnalysis={!!state.analysis}
      />
      
      <main className="flex-1 flex flex-col overflow-hidden">
        <Header />
        
        <div className="flex-1 overflow-y-auto p-6 md:p-8">
          {error && (
            <div className="max-w-4xl mx-auto mb-6 bg-rose-50 border border-rose-200 text-rose-800 px-4 py-3 rounded-xl flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <svg className="w-5 h-5 text-rose-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                <span className="font-medium">{error}</span>
              </div>
              <button onClick={() => setError(null)} className="text-rose-400 hover:text-rose-600">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          )}

          {activeTab === 'input' && (
            <PolicyInput 
              onAnalyze={handleAnalyze} 
              isAnalyzing={state.isAnalyzing} 
              initialText={state.rawText}
            />
          )}

          {activeTab === 'analysis' && state.analysis && (
            <AnalysisDashboard analysis={state.analysis} />
          )}

          {activeTab === 'scenarios' && state.analysis && (
            <ScenarioEvaluator 
              scenarios={state.scenarios}
              onEvaluate={handleEvaluate}
            />
          )}

          {activeTab !== 'input' && !state.analysis && (
            <div className="flex flex-col items-center justify-center h-full text-slate-400">
              <svg className="w-16 h-16 mb-4 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p className="text-xl">Please provide a policy document first</p>
              <button 
                onClick={() => setActiveTab('input')}
                className="mt-4 text-indigo-600 hover:text-indigo-800 font-medium"
              >
                Go to Input
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
