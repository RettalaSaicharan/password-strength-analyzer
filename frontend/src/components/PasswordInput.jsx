import React, { useState } from 'react';
import { Eye, EyeOff, Lock, Copy, Check } from 'lucide-react';

export default function PasswordInput({ password, setPassword, placeholder = "Enter password to analyze..." }) {
  const [showPassword, setShowPassword] = useState(false);
  const [copied, setCopied] = useState(false);

  const toggleShow = () => setShowPassword(!showPassword);

  const handleCopy = () => {
    if (!password) return;
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-gray-300 font-display">
        Enter Password
      </label>
      
      <div className="relative flex items-center">
        {/* Left Side Lock Icon */}
        <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-gray-500">
          <Lock className="w-5 h-5" />
        </span>

        {/* Input field */}
        <input
          type={showPassword ? 'text' : 'password'}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-gray-950/60 border border-gray-800 rounded-2xl py-4 pl-12 pr-28 text-base text-gray-100 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 placeholder-gray-600 transition-all font-mono"
        />

        {/* Right Action Buttons */}
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center gap-1">
          {password && (
            <button
              onClick={handleCopy}
              className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-gray-800 transition-colors"
              title="Copy password"
              type="button"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </button>
          )}
          <button
            onClick={toggleShow}
            className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-gray-800 transition-colors"
            title={showPassword ? "Hide password" : "Show password"}
            type="button"
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <div className="flex justify-between items-center px-1 text-xs">
        <span className="text-gray-500">
          Avoid reusing valuable real-world credentials here.
        </span>
        <span className="text-gray-400 font-mono">
          Length: {password.length} chars
        </span>
      </div>
    </div>
  );
}
