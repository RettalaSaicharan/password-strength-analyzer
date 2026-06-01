import React, { useEffect, useState } from 'react';
import { History, Shield, RefreshCw, UserCheck, AlertTriangle } from 'lucide-react';
import { getUsersList } from '../services/api';

export default function HistoryList({ history, onRefresh, currentUserId, onSwitchUser }) {
  const [users, setUsers] = useState([]);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  // Load user aliases for the dropdown switcher
  const fetchUsers = async () => {
    try {
      const res = await getUsersList();
      setUsers(res.users || []);
    } catch (err) {
      console.error('Failed to load user aliases:', err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [currentUserId]);

  return (
    <div className="glass-panel rounded-3xl p-6 border border-gray-800/80 shadow-2xl space-y-6">
      
      {/* Header and actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold font-display text-white flex items-center gap-2">
            <History className="w-5 h-5 text-indigo-400" />
            Password History Vault
          </h2>
          <p className="text-xs text-gray-400">Stores secure SHA-256 hashes only. Never stores plaintext.</p>
        </div>

        <div className="flex items-center gap-2">
          {/* User Switcher Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                fetchUsers();
                setUserDropdownOpen(!userDropdownOpen);
              }}
              className="px-3.5 py-2 bg-gray-950/60 border border-gray-900 hover:border-gray-800 rounded-xl text-xs font-semibold text-gray-300 flex items-center gap-2"
            >
              <UserCheck className="w-3.5 h-3.5 text-indigo-400" />
              Switch Alias
            </button>
            {userDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-gray-950 border border-gray-850 rounded-xl shadow-xl z-30 p-1 space-y-1">
                <button
                  onClick={() => {
                    onSwitchUser('guest');
                    setUserDropdownOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 text-xs rounded-lg transition-colors ${
                    currentUserId === 'guest' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-900'
                  }`}
                >
                  Guest User
                </button>
                {users.map(u => (
                  <button
                    key={u.id}
                    onClick={() => {
                      onSwitchUser(u.id);
                      setUserDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 text-xs rounded-lg transition-colors ${
                      currentUserId === u.id ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-900'
                    }`}
                  >
                    {u.username}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Refresh Button */}
          <button
            onClick={onRefresh}
            className="p-2 bg-gray-950/60 border border-gray-900 text-gray-400 hover:text-white rounded-xl transition-colors hover:bg-gray-900"
            title="Refresh history"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Warning regarding hash matching */}
      <div className="flex items-start gap-2.5 p-3.5 bg-indigo-500/5 border border-indigo-500/10 rounded-2xl text-[11px] text-indigo-300 leading-relaxed">
        <AlertTriangle className="w-4 h-4 shrink-0 text-indigo-400 mt-0.5" />
        <span>
          <strong>Cryptographic Design Note:</strong> The database stores SHA-256 hashes rather than bcrypt hashes for the history feature. Because SHA-256 is fast and deterministic, we can perform direct exact-match SQL queries to instantly identify reuse, whereas bcrypt is salted and slow, which is used for account logins.
        </span>
      </div>

      {/* History table/list */}
      <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1 no-scrollbar">
        {history.length > 0 ? (
          history.map((record, index) => (
            <div
              key={record.id}
              className="p-3.5 bg-gray-950/40 border border-gray-900 rounded-2xl flex items-center justify-between gap-4 text-xs"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">
                    Record #{history.length - index}
                  </span>
                  <span className="text-[10px] text-indigo-400/60 font-mono">
                    SHA-256 Hash
                  </span>
                </div>
                <div className="font-mono text-gray-400 truncate max-w-[250px] sm:max-w-[400px]">
                  {record.passwordHash}
                </div>
              </div>

              <div className="text-right shrink-0">
                <span className="text-[10px] text-gray-500 block">Commit Date</span>
                <span className="font-medium text-gray-300">{record.ageDisplay}</span>
              </div>
            </div>
          ))
        ) : (
          <div className="py-12 border border-dashed border-gray-900 rounded-3xl text-center text-gray-500">
            <History className="w-8 h-8 text-gray-800 mx-auto mb-2" />
            <p className="text-xs">No password hash records found for this alias.</p>
            <p className="text-[10px] text-gray-600 mt-0.5">Passwords saved in the analyzer will appear here.</p>
          </div>
        )}
      </div>
    </div>
  );
}
