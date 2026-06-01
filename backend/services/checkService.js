/**
 * Service for checking common passwords, dictionary words, sequential patterns,
 * repeated characters, and keyboard patterns.
 */

// A curated list of the 100 most common passwords
const COMMON_PASSWORDS = [
  '123456', 'password', '123456789', '12345', '12345678', '1234', 'qwerty',
  'password123', 'admin', '1234567', 'letmein', '123123', '111111', 'abc123',
  'iloveyou', 'sunshine', 'princess', 'welcome', 'login', 'security', 'password1',
  'admin123', 'secret', 'football', 'monkey', 'shadow', 'superman', 'master',
  '1234567890', 'charlie', 'jessica', 'killer', 'ginger', 'hunter', 'chester',
  'cookie', 'dragon', 'freedom', 'trustno1', 'solitude', 'biscuit', 'perfect',
  'pass123', 'pass456', 'changeit', 'default', 'root', 'user123', 'guest'
];

// A curated list of basic dictionary words to check for dictionary attacks
const DICTIONARY_WORDS = [
  'about', 'account', 'across', 'addition', 'adjustment', 'advertisement', 'agreement',
  'air', 'amount', 'amusement', 'animal', 'answer', 'apparatus', 'approval', 'argument',
  'art', 'attack', 'attempt', 'attention', 'attraction', 'authority', 'back', 'balance',
  'base', 'behavior', 'belief', 'birth', 'bit', 'bite', 'blood', 'blow', 'body', 'brass',
  'bread', 'breath', 'brother', 'building', 'burn', 'burst', 'business', 'butter', 'canvas',
  'care', 'cause', 'chalk', 'chance', 'change', 'cheap', 'cheese', 'chemical', 'chest',
  'chief', 'chin', 'church', 'circle', 'clean', 'clear', 'clock', 'cloth', 'cloud', 'coal',
  'coat', 'cold', 'collar', 'color', 'comb', 'come', 'comfort', 'committee', 'common',
  'company', 'comparison', 'competition', 'condition', 'connection', 'conscious', 'control',
  'cook', 'copper', 'copy', 'cord', 'cork', 'cotton', 'cough', 'country', 'cover', 'cow',
  'crack', 'credit', 'crime', 'crush', 'cry', 'current', 'curve', 'damage', 'danger',
  'dark', 'daughter', 'day', 'dead', 'dear', 'death', 'debt', 'decision', 'deep', 'degree',
  'delicate', 'delivery', 'dependent', 'design', 'desire', 'destruction', 'detail',
  'development', 'different', 'digestion', 'direction', 'dirty', 'discovery', 'discussion',
  'disease', 'disgust', 'distance', 'distribution', 'division', 'do', 'dog', 'door',
  'doubt', 'down', 'drain', 'drawer', 'dress', 'drink', 'driving', 'drop', 'dry', 'dust',
  'ear', 'earth', 'east', 'edge', 'education', 'effect', 'egg', 'elastic', 'electric',
  'end', 'engine', 'enough', 'equal', 'error', 'even', 'event', 'ever', 'every', 'example',
  'exchange', 'existence', 'expansion', 'experience', 'expert', 'eye', 'face', 'fact',
  'fall', 'false', 'family', 'far', 'farm', 'fat', 'father', 'fear', 'feather', 'feeble',
  'feeling', 'female', 'fertile', 'fiction', 'field', 'fight', 'finger', 'fire', 'first',
  'fish', 'fixed', 'flag', 'flame', 'flat', 'flight', 'floor', 'flower', 'fly', 'fold',
  'food', 'foolish', 'foot', 'for', 'force', 'forest', 'forget', 'fork', 'form', 'forward',
  'fowl', 'frame', 'free', 'frequent', 'friend', 'from', 'front', 'fruit', 'full', 'future',
  'garden', 'general', 'get', 'girl', 'give', 'glass', 'glove', 'go', 'goat', 'gold',
  'good', 'government', 'grain', 'grass', 'great', 'green', 'grey', 'grip', 'group',
  'growth', 'guide', 'gun', 'hair', 'hammer', 'hand', 'hanging', 'happy', 'harbor',
  'hard', 'harmony', 'hat', 'hate', 'have', 'he', 'head', 'healthy', 'hearing', 'heart',
  'heat', 'help', 'high', 'history', 'hole', 'hollow', 'hook', 'hope', 'horn', 'horse',
  'hospital', 'hour', 'house', 'how', 'humor', 'ice', 'idea', 'ill', 'important',
  'impulse', 'in', 'increase', 'industry', 'ink', 'insect', 'instrument', 'insurance',
  'interest', 'invention', 'iron', 'island', 'jelly', 'jewel', 'join', 'journey', 'judge',
  'jump', 'keep', 'kettle', 'key', 'kick', 'kind', 'kiss', 'knee', 'knife', 'knot',
  'knowledge', 'land', 'language', 'last', 'late', 'laugh', 'law', 'lead', 'leaf',
  'learning', 'leather', 'left', 'leg', 'let', 'letter', 'level', 'library', 'licence',
  'lie', 'life', 'lift', 'light', 'limit', 'line', 'linen', 'lip', 'liquid', 'list',
  'little', 'living', 'lock', 'long', 'look', 'loose', 'loss', 'loud', 'love', 'low',
  'machine', 'make', 'male', 'man', 'manager', 'map', 'mark', 'market', 'married',
  'mass', 'match', 'materials', 'may', 'meal', 'measure', 'meat', 'medical', 'meeting',
  'memory', 'metal', 'middle', 'military', 'milk', 'mind', 'mine', 'minute', 'mist',
  'mixed', 'money', 'monkey', 'month', 'moon', 'morning', 'mother', 'motion', 'mountain',
  'mouth', 'move', 'much', 'muscle', 'music', 'nail', 'name', 'narrow', 'nation',
  'natural', 'near', 'necessary', 'neck', 'need', 'needle', 'nerve', 'net', 'new',
  'news', 'night', 'no', 'noise', 'normal', 'north', 'nose', 'not', 'note', 'number',
  'nut', 'observation', 'of', 'off', 'offer', 'office', 'oil', 'old', 'on', 'only',
  'open', 'opinion', 'opposite', 'or', 'orange', 'order', 'organization', 'ornament',
  'other', 'out', 'oven', 'over', 'owner', 'page', 'pain', 'paint', 'paper', 'parallel',
  'parcel', 'part', 'past', 'paste', 'payment', 'peace', 'pen', 'pencil', 'person',
  'physical', 'picture', 'pig', 'pin', 'pipe', 'place', 'plane', 'plant', 'plate',
  'play', 'please', 'pleasure', 'plough', 'pocket', 'point', 'poison', 'polish',
  'political', 'poor', 'porter', 'position', 'possible', 'pot', 'potato', 'powder',
  'power', 'present', 'price', 'print', 'prison', 'private', 'probable', 'process',
  'produce', 'profit', 'property', 'prose', 'protest', 'public', 'pull', 'pump',
  'punishment', 'purpose', 'push', 'quality', 'question', 'quick', 'quiet', 'quite',
  'rail', 'rain', 'range', 'rat', 'rate', 'ray', 'reaction', 'reading', 'ready',
  'reason', 'receipt', 'record', 'red', 'regret', 'relation', 'religion', 'representative',
  'request', 'respect', 'responsible', 'rest', 'result', 'reward', 'rhythm', 'rice',
  'rich', 'right', 'ring', 'river', 'road', 'rod', 'roll', 'roof', 'room', 'root',
  'rough', 'round', 'route', 'rub', 'rule', 'run', 'sad', 'safe', 'sail', 'salt',
  'same', 'sand', 'say', 'scale', 'school', 'science', 'scissors', 'screw', 'sea',
  'seat', 'second', 'secret', 'secretary', 'seed', 'seem', 'selection', 'self',
  'send', 'sense', 'sensitive', 'sentence', 'separate', 'serious', 'servant', 'shade',
  'shake', 'shame', 'sharp', 'sheep', 'shelf', 'ship', 'shirt', 'shock', 'shoe',
  'short', 'shut', 'side', 'sign', 'silk', 'silver', 'simple', 'single', 'sister',
  'size', 'skin', 'skirt', 'sky', 'sleep', 'slip', 'slope', 'slow', 'small', 'smell',
  'smile', 'smoke', 'smooth', 'snake', 'sneeze', 'snow', 'soap', 'society', 'sock',
  'soft', 'solid', 'some', 'son', 'song', 'sort', 'sound', 'soup', 'south', 'space',
  'spade', 'special', 'pencil', 'sponge', 'spoon', 'spring', 'square', 'stage',
  'stamp', 'star', 'start', 'statement', 'station', 'steam', 'steel', 'stem', 'step',
  'stick', 'sticky', 'stiff', 'still', 'stitch', 'stocking', 'stomach', 'stone',
  'stop', 'store', 'story', 'straight', 'strange', 'street', 'stretch', 'strong',
  'structure', 'substance', 'such', 'sudden', 'sugar', 'suggestion', 'summer', 'sun',
  'support', 'surprise', 'sweet', 'swim', 'system', 'table', 'tail', 'take', 'talk',
  'tall', 'taste', 'tax', 'teaching', 'tendency', 'test', 'than', 'that', 'the',
  'then', 'theory', 'there', 'thick', 'thin', 'thing', 'this', 'thought', 'thread',
  'throat', 'through', 'thumb', 'thunder', 'ticket', 'tight', 'till', 'time', 'tin',
  'tired', 'to', 'toe', 'together', 'tomorrow', 'tongue', 'tooth', 'top', 'touch',
  'town', 'trade', 'train', 'transport', 'tray', 'tree', 'trick', 'trouble', 'trousers',
  'true', 'turn', 'twist', 'umbrella', 'under', 'unit', 'up', 'use', 'value', 'verse',
  'very', 'vessel', 'view', 'violent', 'voice', 'waiting', 'walk', 'wall', 'war',
  'warm', 'wash', 'waste', 'watch', 'water', 'wave', 'wax', 'way', 'we', 'weak',
  'weather', 'week', 'weight', 'well', 'west', 'wet', 'wheel', 'when', 'where',
  'while', 'whip', 'whisper', 'whistle', 'white', 'who', 'why', 'wide', 'widow',
  'wind', 'window', 'wine', 'wing', 'winter', 'wire', 'wise', 'with', 'woman',
  'wood', 'wool', 'word', 'work', 'worm', 'writing', 'wrong', 'year', 'yellow',
  'yes', 'yesterday', 'you', 'young'
];

/**
 * Checks if the password is on the common passwords blacklist.
 */
function isCommonPassword(password) {
  const normalized = password.toLowerCase().trim();
  return COMMON_PASSWORDS.includes(normalized);
}

/**
 * Checks if the password matches or contains common dictionary words.
 * Looks for words of length 3 or greater within the password.
 */
function isDictionaryWord(password) {
  const normalized = password.toLowerCase();
  
  // Directly matches a dictionary word
  if (DICTIONARY_WORDS.includes(normalized)) return true;

  // Check if password consists entirely of a word + numbers/symbols
  // e.g., "mountain123" or "river!"
  const wordOnly = normalized.replace(/[^a-z]/g, '');
  if (wordOnly.length >= 3 && DICTIONARY_WORDS.includes(wordOnly)) {
    return true;
  }

  // Check if contains any dictionary word of length >= 4 as a substring
  for (const word of DICTIONARY_WORDS) {
    if (word.length >= 4 && normalized.includes(word)) {
      return true;
    }
  }

  return false;
}

/**
 * Detects sequential patterns in characters (e.g. "abc", "1234", "fedc").
 * Looks for sequences of length 4 or more.
 */
function hasSequentialPatterns(password) {
  const normalized = password.toLowerCase();
  if (normalized.length < 4) return false;

  for (let i = 0; i <= normalized.length - 4; i++) {
    const code1 = normalized.charCodeAt(i);
    const code2 = normalized.charCodeAt(i + 1);
    const code3 = normalized.charCodeAt(i + 2);
    const code4 = normalized.charCodeAt(i + 3);

    // Forward sequence (e.g. a, b, c, d or 1, 2, 3, 4)
    if (code2 === code1 + 1 && code3 === code2 + 1 && code4 === code3 + 1) {
      return true;
    }

    // Backward sequence (e.g. d, c, b, a or 4, 3, 2, 1)
    if (code2 === code1 - 1 && code3 === code2 - 1 && code4 === code3 - 1) {
      return true;
    }
  }

  return false;
}

/**
 * Detects character repetitions (e.g., "aaaa", "111111").
 * Looks for 4 or more consecutive repeated characters.
 */
function hasRepeatedCharacters(password) {
  if (password.length < 4) return false;
  
  // Regular expression to match any character repeated 4 or more times in a row
  const repeatRegex = /(.)\1{3,}/;
  return repeatRegex.test(password);
}

/**
 * Detects keyboard spatial patterns (e.g. "qwerty", "asdfg", "zxcvb").
 * Looks for keyboard sequences of length 4 or more.
 */
function hasKeyboardPatterns(password) {
  const normalized = password.toLowerCase();
  
  const keyboardRows = [
    'qwertyuiop',
    'asdfghjkl',
    'zxcvbnm'
  ];

  if (normalized.length < 4) return false;

  // Check rows
  for (const row of keyboardRows) {
    for (let i = 0; i <= row.length - 4; i++) {
      const forwardSeq = row.substring(i, i + 4);
      const backwardSeq = forwardSeq.split('').reverse().join('');

      if (normalized.includes(forwardSeq) || normalized.includes(backwardSeq)) {
        return true;
      }
    }
  }

  return false;
}

/**
 * Runs all security checks on the password.
 */
function runAllChecks(password) {
  const checks = {
    isCommon: isCommonPassword(password),
    isDictionary: isDictionaryWord(password),
    hasSequences: hasSequentialPatterns(password),
    hasRepeats: hasRepeatedCharacters(password),
    hasKeyboardPatterns: hasKeyboardPatterns(password),
  };

  const recommendations = [];
  if (password.length < 8) {
    recommendations.push('Increase password length to at least 8 characters (ideally 12-16).');
  }
  if (checks.isCommon) {
    recommendations.push('This is a highly common password. Choose something unique.');
  }
  if (checks.isDictionary) {
    recommendations.push('Avoid using dictionary words, even combined with numbers.');
  }
  if (checks.hasSequences) {
    recommendations.push('Remove sequential character runs (like "1234" or "abcd").');
  }
  if (checks.hasRepeats) {
    recommendations.push('Avoid repeating the same character consecutively.');
  }
  if (checks.hasKeyboardPatterns) {
    recommendations.push('Avoid simple keyboard layouts (like "qwerty" or "asdf").');
  }

  const missingTypes = [];
  if (!/[a-z]/.test(password)) missingTypes.push('lowercase letters');
  if (!/[A-Z]/.test(password)) missingTypes.push('uppercase letters');
  if (!/[0-9]/.test(password)) missingTypes.push('numbers');
  if (!/[^a-zA-Z0-9]/.test(password)) missingTypes.push('special characters');

  if (missingTypes.length > 0) {
    recommendations.push(`Add ${missingTypes.join(', ')} to increase complexity.`);
  }

  return {
    checks,
    recommendations
  };
}

module.exports = {
  isCommonPassword,
  isDictionaryWord,
  hasSequentialPatterns,
  hasRepeatedCharacters,
  hasKeyboardPatterns,
  runAllChecks
};
