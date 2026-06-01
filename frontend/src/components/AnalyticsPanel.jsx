import React from 'react';
import { Cpu, Globe, Lock, ShieldCheck, Check, X } from 'lucide-react';

export default function AnalyticsPanel({ analysis, password }) {
  if (!password || !analysis) {
    return (
      <div className="glass-panel rounded-3xl p-6 border border-gray-800/80 text-center text-gray-500 min-h-[300px] flex flex-col justify-center items-center">
        <Lock className="w-12 h-12 text-gray-700 mb-3" />
        <p className="font-medium text-sm">Waiting for input...</p>
        <p className="text-xs max-w-[200px] mt-1">Analytics and estimations will populate here in real-time.</p>
      </div>
    );
  }

  const { score, entropy, complexityBreakdown, crackTimes } = analysis;

  // Color classes for score circle
  const getScoreColor = (val) => {
    if (val < 25) return 'text-rose-500 border-rose-500/25';
    if (val < 50) return 'text-orange-500 border-orange-500/25';
    if (val < 70) return 'text-amber-400 border-amber-400/25';
    if (val < 85) return 'text-emerald-500 border-emerald-500/25';
    return 'text-teal-400 border-teal-400/25';
  };

  return (
    <div className="glass-panel rounded-3xl p-6 border border-gray-800/80 shadow-2xl space-y-6">
      <div>
        <h2 className="text-xl font-bold font-display text-white">Cryptographic Analytics</h2>
        <p className="text-xs text-gray-400">Deep structural breakdown and offline/online crack metrics.</p>
      </div>

      {/* Circle score & entropy stats */}
      <div className="grid grid-cols-2 gap-4">
        {/* Score Gauge */}
        <div className="bg-gray-950/40 border border-gray-900 rounded-2xl p-4 flex flex-col items-center justify-center text-center">
          <div className={`w-20 h-20 rounded-full border-4 flex items-center justify-center font-display font-black text-2xl mb-2 ${getScoreColor(score)}`}>
            {score}
          </div>
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Security Score</span>
        </div>

        {/* Entropy Bits Card */}
        <div className="bg-gray-950/40 border border-gray-900 rounded-2xl p-4 flex flex-col items-center justify-center text-center">
          <div className="text-3xl font-black font-display text-indigo-400 mb-2">
            {entropy} <span className="text-xs font-medium text-indigo-500/60">bits</span>
          </div>
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Shannon Entropy</span>
        </div>
      </div>

      {/* Complexity Breakdown */}
      <div className="bg-gray-950/40 border border-gray-900 rounded-2xl p-4 space-y-3">
        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Complexity Breakdown</h3>
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="flex items-center justify-between p-2 bg-gray-900/20 border border-gray-800/40 rounded-xl">
            <span className="text-gray-400">Lowercase (a-z)</span>
            {complexityBreakdown.lowercase ? (
              <Check className="w-4 h-4 text-emerald-400" />
            ) : (
              <X className="w-4 h-4 text-gray-600" />
            )}
          </div>
          <div className="flex items-center justify-between p-2 bg-gray-900/20 border border-gray-800/40 rounded-xl">
            <span className="text-gray-400">Uppercase (A-Z)</span>
            {complexityBreakdown.uppercase ? (
              <Check className="w-4 h-4 text-emerald-400" />
            ) : (
              <X className="w-4 h-4 text-gray-600" />
            )}
          </div>
          <div className="flex items-center justify-between p-2 bg-gray-900/20 border border-gray-800/40 rounded-xl">
            <span className="text-gray-400">Numbers (0-9)</span>
            {complexityBreakdown.numbers ? (
              <Check className="w-4 h-4 text-emerald-400" />
            ) : (
              <X className="w-4 h-4 text-gray-600" />
            )}
          </div>
          <div className="flex items-center justify-between p-2 bg-gray-900/20 border border-gray-800/40 rounded-xl">
            <span className="text-gray-400">Special Symbols</span>
            {complexityBreakdown.symbols ? (
              <Check className="w-4 h-4 text-emerald-400" />
            ) : (
              <X className="w-4 h-4 text-gray-600" />
            )}
          </div>
        </div>
      </div>

      {/* Crack Time Estimates */}
      <div className="space-y-3">
        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Estimated Crack Time</h3>
        <div className="space-y-2.5">
          {/* Online Throttled */}
          <div className="flex items-center justify-between p-3.5 bg-gray-950/60 border border-gray-900 rounded-xl">
            <div className="flex items-center gap-3">
              <Globe className="w-4 h-4 text-emerald-400 shrink-0" />
              <div>
                <span className="text-xs font-bold text-gray-200 block">Online (Rate-Limited)</span>
                <span className="text-[10px] text-gray-500">Guess speed: 100/sec</span>
              </div>
            </div>
            <span className="text-xs font-mono font-bold text-emerald-400">{crackTimes.onlineThrottled}</span>
          </div>

          {/* Online Unthrottled */}
          <div className="flex items-center justify-between p-3.5 bg-gray-950/60 border border-gray-900 rounded-xl">
            <div className="flex items-center gap-3">
              <Globe className="w-4 h-4 text-amber-400 shrink-0" />
              <div>
                <span className="text-xs font-bold text-gray-200 block">Online (API Unthrottled)</span>
                <span className="text-[10px] text-gray-500">Guess speed: 100,000/sec</span>
              </div>
            </div>
            <span className="text-xs font-mono font-bold text-amber-400">{crackTimes.onlineUnthrottled}</span>
          </div>

          {/* Offline Fast */}
          <div className="flex items-center justify-between p-3.5 bg-gray-950/60 border border-gray-900 rounded-xl">
            <div className="flex items-center gap-3">
              <Cpu className="w-4 h-4 text-rose-400 shrink-0" />
              <div>
                <span className="text-xs font-bold text-gray-200 block">Offline Brute Force (GPU)</span>
                <span className="text-[10px] text-gray-500">Guess speed: 10B/sec</span>
              </div>
            </div>
            <span className={`text-xs font-mono font-bold ${entropy < 50 ? 'text-rose-400' : 'text-emerald-400'}`}>
              {crackTimes.offlineFast}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
