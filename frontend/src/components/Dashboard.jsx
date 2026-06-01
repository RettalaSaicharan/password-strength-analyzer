import React from 'react';
import PasswordInput from './PasswordInput';
import { AlertCircle, CheckCircle2, ShieldCheck, ShieldAlert, Heart, Calendar } from 'lucide-react';

export default function Dashboard({ password, setPassword, analysis, onSaveHistory, saveLoading, saveMessage, currentUser }) {
  
  // Resolve strength meter attributes based on score/category
  const getStrengthAttributes = () => {
    if (!password) {
      return {
        percent: 0,
        colorClass: 'bg-gray-800',
        textColor: 'text-gray-500',
        glowClass: '',
        label: 'Enter password'
      };
    }

    const score = analysis?.score || 0;
    const cat = analysis?.strengthCategory || 'Very Weak';

    if (cat === 'Very Weak' || score < 25) {
      return {
        percent: Math.max(10, score),
        colorClass: 'bg-rose-500',
        textColor: 'text-rose-400',
        glowClass: 'glow-rose',
        label: 'Very Weak'
      };
    }
    if (cat === 'Weak' || score < 50) {
      return {
        percent: score,
        colorClass: 'bg-orange-500',
        textColor: 'text-orange-400',
        glowClass: 'glow-amber',
        label: 'Weak'
      };
    }
    if (cat === 'Moderate' || score < 70) {
      return {
        percent: score,
        colorClass: 'bg-amber-400',
        textColor: 'text-amber-400',
        glowClass: 'glow-amber',
        label: 'Moderate'
      };
    }
    if (cat === 'Strong' || score < 85) {
      return {
        percent: score,
        colorClass: 'bg-emerald-500',
        textColor: 'text-emerald-400',
        glowClass: 'glow-emerald',
        label: 'Strong'
      };
    }
    return {
      percent: score,
      colorClass: 'bg-teal-400',
      textColor: 'text-teal-400',
      glowClass: 'glow-emerald',
      label: 'Very Strong'
    };
  };

  const strength = getStrengthAttributes();

  return (
    <div className="glass-panel rounded-3xl p-6 lg:p-8 border border-gray-800/80 shadow-2xl relative overflow-hidden">
      
      {/* Decorative top gradient edge */}
      <div className={`absolute top-0 inset-x-0 h-1.5 transition-all duration-500 ${password ? strength.colorClass : 'bg-gray-800'}`} />

      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-bold font-display text-white flex items-center gap-2">
            Real-Time Analysis
          </h2>
          <p className="text-xs text-gray-400">Type a password below to calculate score, complexity, and vulnerabilities.</p>
        </div>

        {/* Input Component */}
        <PasswordInput password={password} setPassword={setPassword} />

        {/* Strength Meter Grid */}
        <div className="space-y-3 pt-2">
          <div className="flex justify-between items-end">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Password Strength</span>
            <span className={`text-base font-bold font-display ${strength.textColor}`}>
              {strength.label} {password && `(${analysis?.score || 0}/100)`}
            </span>
          </div>

          {/* Dynamic Progress Bar */}
          <div className="w-full h-3 bg-gray-950/80 rounded-full overflow-hidden border border-gray-900 p-0.5">
            <div
              className={`h-full rounded-full transition-all duration-500 ease-out ${strength.colorClass} ${strength.glowClass}`}
              style={{ width: `${strength.percent}%` }}
            />
          </div>
        </div>

        {/* History Alerts */}
        {analysis?.historyStatus && password && (
          <div className="pt-2">
            {analysis.historyStatus.violatesLast5 ? (
              <div className="flex items-start gap-3 p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl text-xs text-rose-300">
                <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0" />
                <div>
                  <span className="font-bold block text-rose-200">History Violation!</span>
                  This password matches one of the last 5 passwords saved in history. Saving is blocked.
                </div>
              </div>
            ) : analysis.historyStatus.isReused ? (
              <div className="flex items-start gap-3 p-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl text-xs text-amber-300">
                <AlertCircle className="w-5 h-5 text-amber-400 shrink-0" />
                <div>
                  <span className="font-bold block text-amber-200">Reused Password Detected</span>
                  You have used this password before (saved: {new Date(analysis.historyStatus.reusedAt).toLocaleString()}). Reusing passwords increases credential stuffing risks.
                </div>
              </div>
            ) : (
              <div className="flex items-start gap-3 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-xs text-emerald-300">
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                <div>
                  <span className="font-bold block text-emerald-200">Unique Password Check Passed</span>
                  This password does not match any entry in your saved password history records.
                </div>
              </div>
            )}
          </div>
        )}

        {/* Recommendations & Checklist */}
        {password && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-gray-900">
            {/* Recommendations List */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Recommendations</h3>
              {analysis?.recommendations && analysis.recommendations.length > 0 ? (
                <ul className="space-y-2">
                  {analysis.recommendations.map((rec, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-gray-300">
                      <AlertCircle className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="flex items-center gap-2.5 p-3 bg-emerald-500/5 border border-emerald-500/10 text-emerald-400 rounded-xl text-xs">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Excellent! Password satisfies all primary design complexity rules.</span>
                </div>
              )}
            </div>

            {/* Checklist */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Static Checks Checklist</h3>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="flex items-center gap-2 text-gray-300">
                  <span className={`w-2 h-2 rounded-full ${analysis?.checks?.isCommon ? 'bg-rose-500' : 'bg-emerald-500'}`} />
                  <span>Common Password</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <span className={`w-2 h-2 rounded-full ${analysis?.checks?.isDictionary ? 'bg-rose-500' : 'bg-emerald-500'}`} />
                  <span>Dictionary Words</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <span className={`w-2 h-2 rounded-full ${analysis?.checks?.hasSequences ? 'bg-rose-500' : 'bg-emerald-500'}`} />
                  <span>Sequential Pattern</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <span className={`w-2 h-2 rounded-full ${analysis?.checks?.hasRepeats ? 'bg-rose-500' : 'bg-emerald-500'}`} />
                  <span>Repeating Chars</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <span className={`w-2 h-2 rounded-full ${analysis?.checks?.hasKeyboardPatterns ? 'bg-rose-500' : 'bg-emerald-500'}`} />
                  <span>Keyboard Patterns</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Save to History Button */}
        {password && (
          <div className="pt-4 border-t border-gray-900 flex justify-between items-center gap-4">
            <div className="text-xs text-gray-400">
              {currentUser 
                ? `Logged in as: ${currentUser.username}` 
                : 'Saving history under: Guest profile. Log in to track privately.'
              }
            </div>
            <div className="flex items-center gap-3">
              {saveMessage && (
                <span className={`text-xs font-medium ${saveMessage.includes('blocked') ? 'text-rose-400' : 'text-emerald-400'}`}>
                  {saveMessage}
                </span>
              )}
              <button
                onClick={onSaveHistory}
                disabled={saveLoading || analysis?.historyStatus?.violatesLast5}
                className={`px-5 py-2.5 text-xs font-semibold rounded-xl transition-all duration-300 ${
                  analysis?.historyStatus?.violatesLast5 
                    ? 'bg-gray-800 text-gray-500 cursor-not-allowed border border-gray-900'
                    : 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-md shadow-indigo-600/10'
                }`}
              >
                {saveLoading ? 'Recording Hash...' : 'Commit Hash to History'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
