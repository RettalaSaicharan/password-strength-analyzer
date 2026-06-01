const crypto = require('crypto');

// A list of random nouns and adjectives to construct secure, memorable passphrases
const PASSPHRASE_WORDS = [
  'Mountain', 'River', 'Forest', 'Ocean', 'Tiger', 'Eagle', 'Shield', 'Castle',
  'Summit', 'Valley', 'Glacier', 'Canyon', 'Shadow', 'Falcon', 'Beacon', 'Anchor',
  'Knight', 'Wizard', 'Planet', 'Galaxy', 'Nebula', 'Thunder', 'Lightning', 'Harvest',
  'Spring', 'Winter', 'Summer', 'Autumn', 'Copper', 'Silver', 'Golden', 'Bronze',
  'Brave', 'Silent', 'Swift', 'Bright', 'Ancient', 'Hidden', 'Wild', 'Mighty'
];

const SPECIAL_SYMBOLS = '!@#$%^&*()_+-=[]{}|;:,.<>?';

/**
 * Returns a cryptographically secure random number within range [0, max - 1].
 */
function getSecureRandomInt(max) {
  return crypto.randomInt(0, max);
}

/**
 * Replace predictable characters with leetspeak/symbols
 */
function applyLeetReplacements(word) {
  const replacements = {
    'a': '@',
    'A': '@',
    's': '$',
    'S': '$',
    'o': '0',
    'O': '0',
    'i': '1',
    'I': '1',
    'e': '3',
    'E': '3',
    't': '7',
    'T': '7',
    'g': '9',
    'G': '9'
  };

  return word.split('').map(char => {
    // 50% chance to replace if replacement exists, to keep it readable but secure
    if (replacements[char] && getSecureRandomInt(10) < 7) {
      return replacements[char];
    }
    return char;
  }).join('');
}

/**
 * Generates a stronger alternative based on modifying the input password.
 */
function generateModifiedAlternative(input) {
  if (!input) return '';

  // Apply leetspeak
  let modified = applyLeetReplacements(input);

  // Toggle casing of random characters
  modified = modified.split('').map(char => {
    if (getSecureRandomInt(10) < 3) {
      return char === char.toUpperCase() ? char.toLowerCase() : char.toUpperCase();
    }
    return char;
  }).join('');

  // Add random secure symbols and numbers
  const randomSymbol1 = SPECIAL_SYMBOLS[getSecureRandomInt(SPECIAL_SYMBOLS.length)];
  const randomSymbol2 = SPECIAL_SYMBOLS[getSecureRandomInt(SPECIAL_SYMBOLS.length)];
  const randomNumber = getSecureRandomInt(100);

  return `${randomSymbol1}${modified}${randomNumber}${randomSymbol2}`;
}

/**
 * Generates a secure passphrase by combining words, symbols, and numbers.
 * Example: M0unt@in#River72$
 */
function generatePassphraseAlternative() {
  const word1 = PASSPHRASE_WORDS[getSecureRandomInt(PASSPHRASE_WORDS.length)];
  let word2 = PASSPHRASE_WORDS[getSecureRandomInt(PASSPHRASE_WORDS.length)];
  
  // Ensure words are unique
  while (word1 === word2) {
    word2 = PASSPHRASE_WORDS[getSecureRandomInt(PASSPHRASE_WORDS.length)];
  }

  // Inject some leetspeak/complexity into word1 or word2
  const modifiedWord1 = applyLeetReplacements(word1);
  const modifiedWord2 = applyLeetReplacements(word2);

  const separator = SPECIAL_SYMBOLS[getSecureRandomInt(SPECIAL_SYMBOLS.length)];
  const number = getSecureRandomInt(100);
  const trailingSymbol = SPECIAL_SYMBOLS[getSecureRandomInt(SPECIAL_SYMBOLS.length)];

  return `${modifiedWord1}${separator}${modifiedWord2}${number}${trailingSymbol}`;
}

/**
 * Generates a completely random cryptographically secure password.
 */
function generateRandomCryptographic(length = 16) {
  const lowercase = 'abcdefghijklmnopqrstuvwxyz';
  const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const numbers = '0123456789';
  const symbols = SPECIAL_SYMBOLS;
  const allChars = lowercase + uppercase + numbers + symbols;

  let password = '';
  // Ensure at least one of each character class is present
  password += lowercase[getSecureRandomInt(lowercase.length)];
  password += uppercase[getSecureRandomInt(uppercase.length)];
  password += numbers[getSecureRandomInt(numbers.length)];
  password += symbols[getSecureRandomInt(symbols.length)];

  // Fill the rest
  for (let i = 4; i < length; i++) {
    password += allChars[getSecureRandomInt(allChars.length)];
  }

  // Shuffle characters securely
  return password.split('').sort(() => getSecureRandomInt(3) - 1).join('');
}

/**
 * Generates suggestions for a given input password.
 */
function getSuggestions(input) {
  const suggestions = [];

  if (input && input.trim().length > 0) {
    suggestions.push({
      type: 'Modified Input',
      password: generateModifiedAlternative(input),
      description: 'Your password modified with leetspeak, numbers, and symbols to block dictionary attacks.'
    });
  }

  suggestions.push({
    type: 'Secure Passphrase',
    password: generatePassphraseAlternative(),
    description: 'A readable passphrase combining words, symbols, and numbers. Highly secure and easy to remember.'
  });

  suggestions.push({
    type: 'Cryptographic Random',
    password: generateRandomCryptographic(16),
    description: 'A fully random, high-entropy password suitable for password managers.'
  });

  return suggestions;
}

module.exports = {
  getSuggestions
};
