
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between z-10">
      <div className="flex items-center space-x-2">
        <h2 className="text-slate-500 font-medium">Policy Engine</h2>
        <span className="text-slate-300">/</span>
        <span className="text-slate-900 font-bold">Standard Operating Logic</span>
      </div>
      
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2 text-sm text-emerald-600 font-medium px-3 py-1 bg-emerald-50 rounded-full border border-emerald-100">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
          <span>Enterprise Ready</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
