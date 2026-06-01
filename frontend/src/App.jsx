import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import AnalyticsPanel from './components/AnalyticsPanel';
import Suggestions from './components/Suggestions';
import EducationalSection from './components/EducationalSection';
import HistoryList from './components/HistoryList';
import { analyzePassword, saveToHistory, getPasswordHistory } from './services/api';
import { ShieldCheck } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('analyzer');
  const [password, setPassword] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [history, setHistory] = useState([]);
  const [currentUserId, setCurrentUserId] = useState('guest');
  const [currentUser, setCurrentUser] = useState(null);
  
  // History Save Status States
  const [saveLoading, setSaveLoading] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');

  // 1. Debounce and fetch password analysis
  useEffect(() => {
    if (!password) {
      setAnalysis(null);
      return;
    }

    const delayDebounceFn = setTimeout(async () => {
      try {
        const data = await analyzePassword(password, currentUserId);
        setAnalysis(data);
      } catch (err) {
        console.error('Error analyzing password:', err);
      }
    }, 250);

    return () => clearTimeout(delayDebounceFn);
  }, [password, currentUserId]);

  // 2. Fetch history records
  const fetchHistory = async () => {
    try {
      const data = await getPasswordHistory(currentUserId);
      setHistory(data.history || []);
    } catch (err) {
      console.error('Failed to load history list:', err);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, [currentUserId]);

  // 3. Commit/Save password hash to history database
  const handleSaveHistory = async () => {
    if (!password) return;
    setSaveLoading(true);
    setSaveMessage('');

    try {
      await saveToHistory(password, currentUserId);
      setSaveMessage('Hash saved successfully!');
      fetchHistory(); // Refresh history listing
      
      // Re-trigger analysis check to update history reuse warnings
      const data = await analyzePassword(password, currentUserId);
      setAnalysis(data);

      setTimeout(() => setSaveMessage(''), 3000);
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.response?.data?.error || 'Save failed';
      setSaveMessage(errorMsg);
      setTimeout(() => setSaveMessage(''), 5000);
    } finally {
      setSaveLoading(false);
    }
  };

  const handleUserChanged = (userId) => {
    setCurrentUserId(userId);
    setSaveMessage('');
  };

  return (
    <Layout
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      currentUser={currentUser}
      setCurrentUser={setCurrentUser}
      onUserChanged={handleUserChanged}
    >
      {activeTab === 'analyzer' ? (
        <div className="space-y-8 animate-fade-in">
          
          {/* Decorative Intro Header */}
          <div className="text-center max-w-2xl mx-auto space-y-2 py-4">
            <h2 className="text-3xl font-extrabold font-display text-white tracking-tight sm:text-4xl flex items-center justify-center gap-3">
              🛡️ Evaluate Password Security
            </h2>
            <p className="text-sm text-gray-400">
              Calculate Shannon entropy, estimate offline guessing resistance, and audit credentials against spatial pattern databases.
            </p>
          </div>

          {/* Core Panel Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left/Middle: Input and strength results */}
            <div className="lg:col-span-2 space-y-8">
              <Dashboard
                password={password}
                setPassword={setPassword}
                analysis={analysis}
                onSaveHistory={handleSaveHistory}
                saveLoading={saveLoading}
                saveMessage={saveMessage}
                currentUser={currentUser}
              />
              {analysis && (
                <Suggestions
                  suggestions={analysis.suggestions}
                  setPassword={setPassword}
                />
              )}
            </div>

            {/* Right: Technical analytics & specifications */}
            <div className="space-y-8">
              <AnalyticsPanel analysis={analysis} password={password} />
              <HistoryList
                history={history}
                onRefresh={fetchHistory}
                currentUserId={currentUserId}
                onSwitchUser={handleUserChanged}
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="animate-fade-in">
          <EducationalSection />
        </div>
      )}
    </Layout>
  );
}
