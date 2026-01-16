
import React, { useState } from 'react';
import { EvaluationResult, ComplianceStatus } from '../types';

interface ScenarioEvaluatorProps {
  scenarios: {
    input: string;
    result: EvaluationResult | null;
    isEvaluating: boolean;
  }[];
  onEvaluate: (input: string) => void;
}

const ScenarioEvaluator: React.FC<ScenarioEvaluatorProps> = ({ scenarios, onEvaluate }) => {
  const [currentInput, setCurrentInput] = useState('');

  const handleRun = () => {
    if (!currentInput.trim()) return;
    onEvaluate(currentInput);
    setCurrentInput('');
  };

  const getStatusStyle = (status: ComplianceStatus) => {
    switch (status) {
      case ComplianceStatus.COMPLIANT: return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case ComplianceStatus.NON_COMPLIANT: return 'bg-rose-100 text-rose-800 border-rose-200';
      case ComplianceStatus.INDETERMINATE: return 'bg-amber-100 text-amber-800 border-amber-200';
      default: return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  return (
    <div className="max-w-5xl mx-auto pb-20">
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">Compliance Playground</h2>
        <p className="text-slate-500">Test specific situations against your extracted policy logic</p>
      </div>

      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden mb-12">
        <div className="p-8">
          <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-widest">Test Scenario Input</label>
          <textarea
            value={currentInput}
            onChange={(e) => setCurrentInput(e.target.value)}
            placeholder="E.g., A user who hasn't logged in for 4 years wants to access their 2021 invoice data. Can we allow this?"
            className="w-full h-32 p-4 text-slate-800 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all resize-none"
          />
          <div className="mt-4 flex justify-end">
            <button
              onClick={handleRun}
              disabled={!currentInput.trim()}
              className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/20 disabled:opacity-50 transition-all flex items-center space-x-2"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              <span>Execute Compliance Check</span>
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-8">
        <h3 className="text-xl font-bold text-slate-900 border-b border-slate-200 pb-2">Results History</h3>
        
        {scenarios.length === 0 ? (
          <div className="bg-slate-100 rounded-xl border-2 border-dashed border-slate-200 p-12 text-center">
            <p className="text-slate-400">No scenarios evaluated yet.</p>
          </div>
        ) : (
          [...scenarios].reverse().map((s, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-6 bg-slate-50 border-b border-slate-200">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Scenario Description</p>
                <p className="text-slate-700 italic">"{s.input}"</p>
              </div>
              
              <div className="p-8">
                {s.isEvaluating ? (
                   <div className="flex flex-col items-center py-12">
                    <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-4"></div>
                    <p className="text-indigo-600 font-bold animate-pulse">Gemini Reasoning Engine Active...</p>
                  </div>
                ) : s.result ? (
                  <div className="animate-in fade-in duration-500">
                    <div className="flex flex-col md:flex-row md:items-start gap-8">
                      <div className="md:w-1/3">
                        <div className={`p-6 rounded-2xl border-2 text-center flex flex-col items-center ${getStatusStyle(s.result.status)}`}>
                          <span className="text-xs font-black uppercase tracking-[0.2em] mb-2 opacity-60">Status</span>
                          <span className="text-2xl font-black">{s.result.status}</span>
                          <div className="mt-4 w-full bg-white/30 h-2 rounded-full overflow-hidden border border-black/5">
                            <div className="bg-current h-full transition-all duration-1000" style={{ width: `${s.result.overallScore}%` }}></div>
                          </div>
                          <span className="text-xs mt-2 font-bold">{s.result.overallScore}% Confidence Score</span>
                        </div>
                      </div>
                      
                      <div className="md:w-2/3">
                        <h4 className="font-bold text-slate-900 mb-2">Executive Summary</h4>
                        <p className="text-slate-600 text-sm leading-relaxed mb-6">{s.result.explanation}</p>
                        
                        <h4 className="font-bold text-slate-900 mb-4 text-sm uppercase tracking-wider">Clause Assesment</h4>
                        <div className="space-y-3">
                          {s.result.findings.map((f, fidx) => (
                            <div key={fidx} className="flex items-start space-x-3 p-3 bg-slate-50 rounded-lg border border-slate-100">
                              <div className={`mt-1 w-2 h-2 rounded-full shrink-0 ${f.isCompliant ? 'bg-emerald-500' : 'bg-rose-500'}`}></div>
                              <div>
                                <span className="text-xs font-mono font-bold text-slate-400 block mb-1">{f.ruleId}</span>
                                <p className="text-sm text-slate-700 leading-snug">{f.assessment}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <p className="text-rose-500 font-bold">Error during evaluation.</p>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      <div className="mt-12 bg-indigo-900 rounded-2xl p-8 text-white relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="md:w-2/3">
            <h3 className="text-2xl font-bold mb-2">Export Compliance Audit</h3>
            <p className="text-indigo-200 text-sm">Download a certified PDF of these evaluations including the reasoning traces and associated policy clauses for legal archive.</p>
          </div>
          <button className="bg-white text-indigo-900 px-6 py-3 rounded-xl font-bold hover:bg-indigo-50 transition-colors shadow-lg">
            Download Audit Trail
          </button>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
      </div>
    </div>
  );
};

export default ScenarioEvaluator;
