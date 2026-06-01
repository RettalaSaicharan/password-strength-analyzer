import React, { useState } from 'react';
import { Shield, User, Lock, Key, LogOut, RefreshCw } from 'lucide-react';
import { signupUser, loginUser } from '../services/api';

export default function Layout({ children, activeTab, setActiveTab, currentUser, setCurrentUser, onUserChanged }) {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    try {
      if (isLogin) {
        const res = await loginUser(username, password);
        setCurrentUser(res.user);
        setAuthSuccess('Login successful!');
        setTimeout(() => {
          setShowAuthModal(false);
          onUserChanged(res.user.id);
        }, 1000);
      } else {
        const res = await signupUser(username, password);
        setAuthSuccess('Registration successful! You can now log in.');
        setIsLogin(true);
        setPassword('');
      }
    } catch (err) {
      setAuthError(err.response?.data?.error || 'Authentication failed');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    onUserChanged('guest');
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="glass-panel sticky top-0 z-50 px-6 py-4 flex items-center justify-between border-b border-gray-800">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600/20 p-2 rounded-xl border border-indigo-500/30">
            <Shield className="w-6 h-6 text-indigo-400" />
          </div>
          <div>
            <h1 className="text-xl font-bold font-display tracking-tight text-white flex items-center gap-1.5">
              ShieldGuard
            </h1>
            <p className="text-xs text-gray-400">Password Strength & Security Hub</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1 bg-gray-950/60 p-1.5 rounded-xl border border-gray-800/80">
          <button
            onClick={() => setActiveTab('analyzer')}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
              activeTab === 'analyzer'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-gray-400 hover:text-white hover:bg-gray-900/60'
            }`}
          >
            Password Analyzer
          </button>
          <button
            onClick={() => setActiveTab('education')}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
              activeTab === 'education'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-gray-400 hover:text-white hover:bg-gray-900/60'
            }`}
          >
            Educational Hub
          </button>
        </nav>

        {/* User Account Controls */}
        <div className="flex items-center gap-3">
          {currentUser ? (
            <div className="flex items-center gap-3 bg-gray-900/40 border border-gray-800 pl-3 pr-1.5 py-1.5 rounded-xl">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-indigo-500/20 text-indigo-400 rounded-full flex items-center justify-center border border-indigo-500/20">
                  <User className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs text-gray-300 font-medium max-w-[80px] truncate">{currentUser.username}</span>
              </div>
              <button
                onClick={handleLogout}
                className="p-1 text-gray-400 hover:text-rose-400 rounded-lg hover:bg-rose-500/10 transition-colors"
                title="Log out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                setShowAuthModal(true);
                setAuthError('');
                setAuthSuccess('');
              }}
              className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-indigo-300 bg-indigo-500/10 border border-indigo-500/30 rounded-xl hover:bg-indigo-600 hover:text-white transition-all duration-300"
            >
              <User className="w-4 h-4" />
              Sign In / Sign Up
            </button>
          )}
        </div>
      </header>

      {/* Main Content Body */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="py-6 border-t border-gray-900 bg-gray-950/20 text-center text-xs text-gray-500">
        <p>© 2026 ShieldGuard. Developed to demonstrate advanced cryptographic concepts, entropy, and secure storage practices.</p>
      </footer>

      {/* Authentication Modal */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel w-full max-w-md rounded-2xl border border-gray-800 shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-gray-850 flex items-center justify-between">
              <h3 className="text-lg font-bold font-display text-white">
                {isLogin ? 'Sign In' : 'Create Security Account'}
              </h3>
              <button
                onClick={() => setShowAuthModal(false)}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="p-6 space-y-4">
              {authError && (
                <div className="p-3 text-xs bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-lg">
                  {authError}
                </div>
              )}
              {authSuccess && (
                <div className="p-3 text-xs bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg">
                  {authSuccess}
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1.5">Username</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
                    <User className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full bg-gray-950/60 border border-gray-800 rounded-xl py-2.5 pl-10 pr-4 text-sm text-gray-200 focus:outline-none focus:border-indigo-500"
                    placeholder="Enter security alias..."
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1.5">Password</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
                    <Lock className="w-4 h-4" />
                  </span>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-gray-950/60 border border-gray-800 rounded-xl py-2.5 pl-10 pr-4 text-sm text-gray-200 focus:outline-none focus:border-indigo-500"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-medium text-sm transition-all duration-300 shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-2"
              >
                <Key className="w-4 h-4" />
                {isLogin ? 'Login to Vault' : 'Register Secure Profile'}
              </button>

              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsLogin(!isLogin);
                    setAuthError('');
                    setAuthSuccess('');
                  }}
                  className="text-xs text-indigo-400 hover:text-indigo-300 underline"
                >
                  {isLogin ? "Need an account? Register" : 'Already have an account? Sign in'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
