import React, { useState } from 'react';
import { Sparkles, Copy, Check, ArrowRight } from 'lucide-react';

export default function Suggestions({ suggestions, setPassword }) {
  const [copiedIndex, setCopiedIndex] = useState(null);

  const handleCopy = (pwd, index) => {
    navigator.clipboard.writeText(pwd);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  if (!suggestions || suggestions.length === 0) {
    return null;
  }

  return (
    <div className="glass-panel rounded-3xl p-6 border border-gray-800/80 shadow-2xl space-y-4">
      <div className="flex items-center gap-2">
        <Sparkles className="w-5 h-5 text-indigo-400" />
        <h2 className="text-xl font-bold font-display text-white">Secure Suggestions</h2>
      </div>
      <p className="text-xs text-gray-400">
        Improve your credential strength by choosing one of these secure, computed alternatives:
      </p>

      <div className="space-y-4">
        {suggestions.map((sug, idx) => (
          <div
            key={idx}
            className="group p-4 bg-gray-950/50 border border-gray-900 rounded-2xl hover:border-indigo-500/30 transition-all duration-300 relative overflow-hidden"
          >
            {/* Background design glow on hover */}
            <div className="absolute inset-0 bg-indigo-600/[0.02] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-indigo-500/10 text-indigo-300 text-[10px] font-bold rounded-md border border-indigo-500/20 uppercase tracking-wider">
                    {sug.type}
                  </span>
                </div>
                <div className="text-sm font-mono font-bold text-indigo-200 select-all py-1">
                  {sug.password}
                </div>
                <p className="text-xs text-gray-400 max-w-md">
                  {sug.description}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {/* Apply Suggestion */}
                <button
                  onClick={() => setPassword(sug.password)}
                  className="px-3.5 py-2 bg-gray-900 hover:bg-indigo-600 text-gray-300 hover:text-white rounded-xl text-xs font-semibold border border-gray-850 hover:border-indigo-500 transition-all flex items-center gap-1.5"
                  title="Apply to analyzer"
                >
                  Analyze
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                {/* Copy Button */}
                <button
                  onClick={() => handleCopy(sug.password, idx)}
                  className="p-2 bg-gray-900 hover:bg-gray-850 text-gray-400 hover:text-white rounded-xl border border-gray-850 transition-colors"
                  title="Copy password"
                >
                  {copiedIndex === idx ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
