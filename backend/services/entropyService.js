/**
 * service for calculating password entropy, complexity breakdown,
 * estimated crack time, and overall score (0-100).
 */

/**
 * Calculates Shannon entropy for a given password.
 * H = L * log2(R)
 * where L is password length and R is the character pool size.
 */
function calculateEntropy(password) {
  if (!password) return { entropy: 0, poolSize: 0, breakdown: { lowercase: false, uppercase: false, numbers: false, symbols: false } };

  const length = password.length;
  let poolSize = 0;
  
  const breakdown = {
    lowercase: /[a-z]/.test(password),
    uppercase: /[A-Z]/.test(password),
    numbers: /[0-9]/.test(password),
    symbols: /[^a-zA-Z0-9]/.test(password),
  };

  if (breakdown.lowercase) poolSize += 26;
  if (breakdown.uppercase) poolSize += 26;
  if (breakdown.numbers) poolSize += 10;
  if (breakdown.symbols) poolSize += 33; // Approx. standard special chars

  if (poolSize === 0) return { entropy: 0, poolSize: 0, breakdown };

  const entropy = length * Math.log2(poolSize);

  return {
    entropy: Math.round(entropy * 100) / 100,
    poolSize,
    breakdown,
  };
}

/**
 * Classifies password strength based on entropy and length.
 */
function getStrengthCategory(entropy, length) {
  if (length === 0) return 'Very Weak';
  if (length < 8) return 'Very Weak';
  
  if (entropy < 28) return 'Very Weak';
  if (entropy < 40) return 'Weak';
  if (entropy < 60) return 'Moderate';
  if (entropy < 80) return 'Strong';
  return 'Very Strong';
}

/**
 * Estimates the time required to crack the password.
 * Assumes a brute force attack at different guessing speeds.
 * - Online (Throttled): 100 guesses/sec (standard web app with login rate limits)
 * - Online (Unthrottled): 100,000 guesses/sec (fast API endpoint)
 * - Offline (Fast): 10^10 guesses/sec (modern GPU rig attacking raw hashes)
 */
function estimateCrackTime(entropy) {
  if (entropy === 0) return { seconds: 0, display: 'Instant' };

  const totalCombinations = Math.pow(2, entropy);

  // Guessing speeds
  const speeds = {
    onlineThrottled: 100,
    onlineUnthrottled: 100000,
    offlineFast: 10000000000, // 10 billion guesses/sec
  };

  // Calculate times
  const timeInSeconds = totalCombinations / 2; // Average cases require trying half the keyspace

  return {
    onlineThrottled: formatTime(timeInSeconds / speeds.onlineThrottled),
    onlineUnthrottled: formatTime(timeInSeconds / speeds.onlineUnthrottled),
    offlineFast: formatTime(timeInSeconds / speeds.offlineFast),
    rawSecondsOffline: timeInSeconds / speeds.offlineFast
  };
}

function formatTime(seconds) {
  if (seconds < 1) return 'Instant';
  if (seconds < 60) return `${Math.round(seconds)} seconds`;
  
  const minutes = seconds / 60;
  if (minutes < 60) return `${Math.round(minutes)} minutes`;
  
  const hours = minutes / 60;
  if (hours < 24) return `${Math.round(hours)} hours`;
  
  const days = hours / 24;
  if (days < 30) return `${Math.round(days)} days`;
  
  const months = days / 30;
  if (months < 12) return `${Math.round(months)} months`;
  
  const years = months / 12;
  if (years < 100) return `${Math.round(years)} years`;
  if (years < 1000000) return `${Math.round(years / 1000) * 1000} years`;
  return 'Centuries';
}

/**
 * Calculates a consolidated score from 0 to 100.
 * Incorporates length, entropy, complexity classes, and deductions.
 */
function calculateScore(password, checks) {
  if (!password) return 0;

  const { entropy, breakdown } = calculateEntropy(password);
  const length = password.length;

  let score = 0;

  // 1. Length contribution (up to 30 points)
  // 3 points per character up to 10 chars
  score += Math.min(length * 3, 30);
  // Additional points for longer passwords (bonus up to 15 points)
  if (length > 10) {
    score += Math.min((length - 10) * 2, 15);
  }

  // 2. Character diversity (up to 20 points: 5 points for each category)
  if (breakdown.lowercase) score += 5;
  if (breakdown.uppercase) score += 5;
  if (breakdown.numbers) score += 5;
  if (breakdown.symbols) score += 5;

  // 3. Entropy contribution (up to 35 points)
  // Scale entropy: 80 bits of entropy or more gets full 35 points
  score += Math.min((entropy / 80) * 35, 35);

  // 4. Extra bonus for long mixed character passwords (up to 5 points)
  if (length >= 12 && breakdown.lowercase && breakdown.uppercase && (breakdown.numbers || breakdown.symbols)) {
    score += 5;
  }

  // 5. Deductions based on security failures
  let deductions = 0;

  if (checks.isCommon) deductions += 40;
  if (checks.isDictionary) deductions += 25;
  if (checks.hasSequences) deductions += 15;
  if (checks.hasRepeats) deductions += 15;
  if (checks.hasKeyboardPatterns) deductions += 15;

  // Deduct for very short length
  if (length < 8) {
    deductions += 30;
  }

  score = Math.max(0, Math.round(score - deductions));
  return Math.min(score, 100);
}

module.exports = {
  calculateEntropy,
  getStrengthCategory,
  estimateCrackTime,
  calculateScore
};
