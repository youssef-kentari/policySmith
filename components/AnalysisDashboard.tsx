
import React, { useState } from 'react';
import { PolicyAnalysis } from '../types';

interface AnalysisDashboardProps {
  analysis: PolicyAnalysis;
}

const AnalysisDashboard: React.FC<AnalysisDashboardProps> = ({ analysis }) => {
  const [activeTab, setActiveTab] = useState<'rules' | 'audits' | 'json'>('rules');

  return (
    <div className="max-w-6xl mx-auto pb-12">
      <div className="mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="inline-block px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-full mb-2">
            ENGINE VERSION: GEMINI-3.0-V2
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{analysis.title}</h1>
          <p className="text-slate-500 mt-1">Scope: {analysis.scope}</p>
        </div>
        <div className="flex bg-white rounded-lg p-1 border border-slate-200 shadow-sm h-fit">
          <button 
            onClick={() => setActiveTab('rules')}
            className={`px-4 py-2 rounded-md text-sm font-semibold transition-all ${activeTab === 'rules' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            Rule Set
          </button>
          <button 
            onClick={() => setActiveTab('audits')}
            className={`px-4 py-2 rounded-md text-sm font-semibold transition-all ${activeTab === 'audits' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            Audits & Risks
          </button>
          <button 
            onClick={() => setActiveTab('json')}
            className={`px-4 py-2 rounded-md text-sm font-semibold transition-all ${activeTab === 'json' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            Executable JSON
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Rules" value={analysis.rules.length} color="indigo" />
        <StatCard title="Ambiguities" value={analysis.ambiguities.length} color="amber" />
        <StatCard title="Conflicts" value={analysis.conflicts.length} color="rose" />
        <StatCard title="Missing Terms" value={analysis.missingDefinitions.length} color="slate" />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        {activeTab === 'rules' && (
          <div className="divide-y divide-slate-100">
            {analysis.rules.map((rule) => (
              <div key={rule.id} className="p-6 hover:bg-slate-50/50 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded font-mono text-xs font-bold uppercase tracking-wider">
                      {rule.id}
                    </span>
                    <h3 className="text-lg font-bold text-slate-800">{rule.title}</h3>
                  </div>
                </div>
                <p className="text-slate-600 text-sm mb-4 leading-relaxed">{rule.description}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-indigo-50/50 p-4 rounded-lg border border-indigo-100">
                    <h4 className="text-xs font-bold text-indigo-700 uppercase tracking-widest mb-2 flex items-center">
                      <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
                      Conditions
                    </h4>
                    <ul className="space-y-1">
                      {rule.conditions.map((c, idx) => <li key={idx} className="text-sm text-slate-700 leading-tight">• {c}</li>)}
                    </ul>
                  </div>
                  <div className="bg-rose-50/50 p-4 rounded-lg border border-rose-100">
                    <h4 className="text-xs font-bold text-rose-700 uppercase tracking-widest mb-2 flex items-center">
                      <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd"></path></svg>
                      Exceptions
                    </h4>
                    <ul className="space-y-1">
                      {rule.exceptions.map((e, idx) => <li key={idx} className="text-sm text-slate-700 leading-tight">• {e}</li>)}
                    </ul>
                  </div>
                </div>
                {rule.consequences && (
                   <div className="mt-4 flex items-center space-x-2 text-xs text-slate-500 bg-slate-50 p-2 rounded">
                    <span className="font-bold uppercase tracking-wider text-slate-700">Consequence:</span>
                    <span>{rule.consequences}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {activeTab === 'audits' && (
          <div className="p-8 space-y-12">
            <section>
              <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
                <span className="w-8 h-8 bg-amber-100 text-amber-600 rounded-lg flex items-center justify-center mr-3">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                </span>
                Ambiguity Analysis
              </h3>
              <div className="space-y-4">
                {analysis.ambiguities.length > 0 ? analysis.ambiguities.map((a, idx) => (
                  <div key={idx} className="p-4 bg-amber-50 rounded-lg border border-amber-200">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="text-amber-800 font-bold bg-amber-200/50 px-2 py-0.5 rounded text-sm italic">"{a.phrase}"</span>
                    </div>
                    <p className="text-amber-900 text-sm mb-1"><span className="font-bold">Issue:</span> {a.issue}</p>
                    <p className="text-emerald-700 text-sm italic"><span className="font-bold not-italic">Recommendation:</span> {a.suggestion}</p>
                  </div>
                )) : <p className="text-slate-400 italic">No significant linguistic ambiguities detected.</p>}
              </div>
            </section>

            <section>
              <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
                <span className="w-8 h-8 bg-rose-100 text-rose-600 rounded-lg flex items-center justify-center mr-3">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" /></svg>
                </span>
                Logical Conflicts
              </h3>
              <div className="space-y-4">
                {analysis.conflicts.length > 0 ? analysis.conflicts.map((c, idx) => (
                  <div key={idx} className="p-4 bg-rose-50 rounded-lg border border-rose-200">
                    <div className="flex items-center space-x-2 mb-2">
                      {c.ruleIds.map(rid => (
                        <span key={rid} className="bg-rose-200/50 text-rose-900 px-2 py-0.5 rounded text-xs font-mono font-bold uppercase">{rid}</span>
                      ))}
                    </div>
                    <p className="text-rose-900 text-sm">{c.description}</p>
                  </div>
                )) : <p className="text-slate-400 italic">No direct logical contradictions found across clauses.</p>}
              </div>
            </section>

            <section>
              <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
                <span className="w-8 h-8 bg-slate-100 text-slate-600 rounded-lg flex items-center justify-center mr-3">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" /></svg>
                </span>
                Missing Definitions
              </h3>
              <div className="flex flex-wrap gap-2">
                {analysis.missingDefinitions.length > 0 ? analysis.missingDefinitions.map((term, idx) => (
                  <span key={idx} className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-semibold">
                    {term}
                  </span>
                )) : <p className="text-slate-400 italic">All key terminology appears to be properly defined.</p>}
              </div>
            </section>
          </div>
        )}

        {activeTab === 'json' && (
          <div className="p-0 bg-slate-900">
            <div className="flex items-center justify-between px-6 py-3 bg-slate-800 border-b border-slate-700">
              <span className="text-slate-400 text-xs font-mono">policy_schema.json</span>
              <button 
                onClick={() => navigator.clipboard.writeText(JSON.stringify(analysis, null, 2))}
                className="text-slate-400 hover:text-white text-xs font-semibold flex items-center transition-colors"
              >
                <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" /></svg>
                Copy JSON
              </button>
            </div>
            <pre className="p-8 text-indigo-300 font-mono text-sm overflow-x-auto whitespace-pre-wrap">
              {JSON.stringify(analysis, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
};

const StatCard: React.FC<{ title: string, value: number, color: string }> = ({ title, value, color }) => {
  const colors: any = {
    indigo: 'bg-indigo-50 border-indigo-100 text-indigo-700',
    amber: 'bg-amber-50 border-amber-100 text-amber-700',
    rose: 'bg-rose-50 border-rose-100 text-rose-700',
    slate: 'bg-slate-50 border-slate-200 text-slate-700'
  };

  return (
    <div className={`p-5 rounded-xl border ${colors[color] || colors.slate} shadow-sm`}>
      <p className="text-xs font-bold uppercase tracking-wider opacity-70 mb-1">{title}</p>
      <p className="text-3xl font-black">{value}</p>
    </div>
  );
};

export default AnalysisDashboard;
