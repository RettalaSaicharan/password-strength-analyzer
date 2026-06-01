import React, { useState } from 'react';
import { BookOpen, Hash, Key, Cpu, Zap, ShieldCheck } from 'lucide-react';

const TOPICS = [
  {
    id: 'hashing',
    title: 'Password Hashing & Cryptography',
    icon: Hash,
    content: (
      <div className="space-y-4 text-sm text-gray-300">
        <p>
          <strong className="text-white">What is hashing?</strong> A cryptographic hash function takes an input (like a password) and returns a fixed-length string of bytes (the hash). It is a <span className="text-indigo-400 font-semibold">one-way function</span>—it is computationally impossible to reverse the hash back into the plaintext password.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="bg-gray-950/60 p-4 border border-gray-900 rounded-2xl">
            <h4 className="font-bold text-white mb-1.5 flex items-center gap-1.5 text-xs uppercase tracking-wider text-indigo-400">
              SHA-256 (Secure Hash Algorithm)
            </h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              Fast and deterministic. Commonly used for integrity verification and database lookup. In this app, we use SHA-256 to hash passwords before checking history because it generates consistent hashes, enabling quick checks for password reuse across a user's vault.
            </p>
          </div>
          <div className="bg-gray-950/60 p-4 border border-gray-900 rounded-2xl">
            <h4 className="font-bold text-white mb-1.5 flex items-center gap-1.5 text-xs uppercase tracking-wider text-emerald-400">
              Bcrypt & Key Derivation
            </h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              Slow by design. Bcrypt incorporates a salt (to prevent rainbow table attacks) and a configurable cost factor (work factor). This makes brute-forcing offline databases incredibly slow and expensive. We use bcrypt for user authentication.
            </p>
          </div>
        </div>
        <div className="bg-amber-500/10 border border-amber-500/20 p-4 rounded-2xl text-xs text-amber-300">
          <strong className="block text-amber-200 mb-1">Security Rule: Never Store Plaintext Passwords!</strong>
          If an attacker breaches a database, plaintext passwords compromise user accounts across the web. Modern systems hash with bcrypt, Argon2, or PBKDF2 to safeguard credentials.
        </div>
      </div>
    )
  },
  {
    id: 'entropy',
    title: 'Password Entropy',
    icon: Key,
    content: (
      <div className="space-y-4 text-sm text-gray-300">
        <p>
          <strong className="text-white">Entropy</strong> measures the unpredictability of a password. It is calculated in bits: the higher the bits, the larger the search space an attacker has to guess.
        </p>
        <div className="bg-gray-950/60 p-4 border border-gray-900 rounded-2xl font-mono text-xs">
          <div className="text-white font-bold mb-1">Shannon Entropy Formula:</div>
          H = L * log2(R)
          <div className="text-gray-500 mt-2">
            Where:<br />
            - L = Password Length (characters)<br />
            - R = Character Pool Size (lowercase=26, uppercase=26, numbers=10, symbols=33)
          </div>
        </div>
        <p>
          Increasing <span className="text-indigo-400 font-semibold">password length</span> boosts entropy far more than simply adding symbols. A long password (like a 4-word passphrase) has higher entropy and is much easier for humans to remember than a short, garbled string.
        </p>
      </div>
    )
  },
  {
    id: 'attacks',
    title: 'Brute-force vs. Dictionary Attacks',
    icon: Cpu,
    content: (
      <div className="space-y-4 text-sm text-gray-300">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gray-950/60 p-4 border border-gray-900 rounded-2xl">
            <h4 className="font-bold text-white mb-2 flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" />
              Brute-Force Attacks
            </h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              Attackers use specialized hardware (GPUs/ASICs) to systematically try every possible character combination. If your password is short (e.g. 6-7 characters), brute-force tools can guess it in seconds, regardless of complexity symbols.
            </p>
          </div>
          <div className="bg-gray-950/60 p-4 border border-gray-900 rounded-2xl">
            <h4 className="font-bold text-white mb-2 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-indigo-400" />
              Dictionary Attacks
            </h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              Attackers try lists of common words, dictionary entries, names, and previously leaked passwords. Using words like "mountain", "welcome", or "admin"—even mixed with numbers like "mountain123"—makes passwords highly vulnerable to dictionary tools.
            </p>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'practices',
    title: 'Password Best Practices',
    icon: ShieldCheck,
    content: (
      <div className="space-y-4 text-sm text-gray-300">
        <ul className="space-y-3">
          <li className="flex items-start gap-3">
            <span className="w-5 h-5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs flex items-center justify-center font-bold shrink-0 mt-0.5">1</span>
            <div>
              <strong className="text-white block">Use a Password Manager</strong>
              Store unique, cryptographically random passwords for every single account in a secure vault.
            </div>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-5 h-5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs flex items-center justify-center font-bold shrink-0 mt-0.5">2</span>
            <div>
              <strong className="text-white block">Enable Multi-Factor Authentication (MFA)</strong>
              Even if a password is compromised, MFA adds a second layer of defense (like authenticator apps or security keys).
            </div>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-5 h-5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs flex items-center justify-center font-bold shrink-0 mt-0.5">3</span>
            <div>
              <strong className="text-white block">Prefer Length Over Randomness (Passphrases)</strong>
              A password like "Brave-Glacier-Harvest-Planet-98" is incredibly strong, easy to remember, and virtually un-crackable.
            </div>
          </li>
        </ul>
      </div>
    )
  }
];

export default function EducationalSection() {
  const [activeTopic, setActiveTopic] = useState('hashing');

  const currentTopic = TOPICS.find(t => t.id === activeTopic);
  const IconComponent = currentTopic.icon;

  return (
    <div className="glass-panel rounded-3xl p-6 lg:p-8 border border-gray-800/80 shadow-2xl space-y-6">
      <div>
        <h2 className="text-xl font-bold font-display text-white">Security Education Hub</h2>
        <p className="text-xs text-gray-400">Learn about password storage, cryptography algorithms, and common attack vectors.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Navigation Sidebar */}
        <div className="w-full lg:w-1/3 flex flex-col gap-2">
          {TOPICS.map((topic) => {
            const TopicIcon = topic.icon;
            return (
              <button
                key={topic.id}
                onClick={() => setActiveTopic(topic.id)}
                className={`flex items-center gap-3 p-3.5 rounded-2xl text-left text-xs font-semibold border transition-all ${
                  activeTopic === topic.id
                    ? 'bg-indigo-600 border-indigo-500 text-white shadow-md shadow-indigo-600/10'
                    : 'bg-gray-950/20 border-gray-900 text-gray-400 hover:text-white hover:bg-gray-900/40'
                }`}
              >
                <TopicIcon className="w-4 h-4 shrink-0" />
                {topic.title}
              </button>
            );
          })}
        </div>

        {/* Content Display */}
        <div className="flex-1 bg-gray-950/40 border border-gray-900 p-6 rounded-3xl min-h-[250px]">
          <div className="flex items-center gap-2 mb-4 border-b border-gray-900 pb-3">
            <IconComponent className="w-5 h-5 text-indigo-400" />
            <h3 className="text-base font-bold font-display text-white">{currentTopic.title}</h3>
          </div>
          {currentTopic.content}
        </div>
      </div>
    </div>
  );
}
