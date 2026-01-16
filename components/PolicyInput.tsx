
import React, { useState } from 'react';

interface PolicyInputProps {
  onAnalyze: (text: string) => void;
  isAnalyzing: boolean;
  initialText: string;
}

const PolicyInput: React.FC<PolicyInputProps> = ({ onAnalyze, isAnalyzing, initialText }) => {
  const [text, setText] = useState(initialText);

  const DEMO_POLICY = `Data Retention and Deletion Policy (v2.1)
  
1. Scope
This policy applies to all personal data collected through the "SafeGuard" platform.

2. Retention Periods
2.1 User account data shall be retained for 3 years after the last login date.
2.2 Transaction records must be stored for 7 years for tax compliance.
2.3 Support logs should be deleted after 90 days.

3. Rules
3.1 Financial data can only be accessed by Level 3 administrators.
3.2 If a user requests account deletion, all personal data (excluding transaction records) must be purged within 30 days.
3.3 No data may be transferred to non-EU regions without prior written consent from the Data Protection Officer.

4. Exceptions
4.1 Data involved in active legal litigation is exempt from standard deletion schedules until the legal matter is resolved.
4.2 Anonymous aggregate data is outside the scope of this policy.

5. Violations
Unauthorized access to financial data will result in immediate suspension.`;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Document Input</h3>
            <p className="text-slate-500 text-sm">Paste your policy text or use a template</p>
          </div>
          <button 
            onClick={() => setText(DEMO_POLICY)}
            className="text-xs font-semibold text-indigo-600 hover:bg-indigo-50 px-3 py-1 rounded transition-colors"
          >
            Load Demo Policy
          </button>
        </div>
        
        <div className="p-6">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste your legal document or policy here..."
            className="w-full h-96 p-4 text-slate-700 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all font-serif resize-none"
          />
          
          <div className="mt-6 flex flex-col space-y-4">
             <div className="bg-amber-50 border border-amber-100 rounded-lg p-4 flex items-start space-x-3">
              <svg className="w-5 h-5 text-amber-500 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div className="text-sm text-amber-800">
                <p className="font-bold">Heads up!</p>
                <p>Gemini 3 will process this text to extract executable rules. Processing time depends on document length.</p>
              </div>
            </div>

            <button
              onClick={() => onAnalyze(text)}
              disabled={!text.trim() || isAnalyzing}
              className={`w-full py-4 rounded-xl font-bold text-white transition-all transform active:scale-[0.98] flex items-center justify-center space-x-2 ${
                isAnalyzing ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-600/20'
              }`}
            >
              {isAnalyzing ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Analyzing Structural Logic...</span>
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span>Analyze Policy Architecture</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center mb-4">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
            </svg>
          </div>
          <h4 className="font-bold text-slate-900 mb-2">Deterministic Extraction</h4>
          <p className="text-slate-500 text-sm leading-relaxed">Converts vague paragraphs into strict IF-THEN conditional rule trees.</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center mb-4">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h4 className="font-bold text-slate-900 mb-2">Conflict Resolution</h4>
          <p className="text-slate-500 text-sm leading-relaxed">Automatically detects logical contradictions between separate clauses.</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="w-10 h-10 bg-purple-50 text-purple-600 rounded-lg flex items-center justify-center mb-4">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </div>
          <h4 className="font-bold text-slate-900 mb-2">Ambiguity Auditing</h4>
          <p className="text-slate-500 text-sm leading-relaxed">Highlights fuzzy language that could lead to legal interpretation risks.</p>
        </div>
      </div>
    </div>
  );
};

export default PolicyInput;
