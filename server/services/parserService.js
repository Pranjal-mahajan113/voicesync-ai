// ---- Shabdon ki lists ----

// "project" kaise likha ja sakta hai (mic alag spelling bhi likhta hai)
const PROJECT_WORDS = ['project', 'प्रोजेक्ट', 'प्रोजैक्ट', 'प्रोजेक्‍ट'];

// Project ka letter (English, Hindi aur mic ki aam spellings)
const LETTERS = new Map([
  ['a', 'A'], ['ay', 'A'], ['ए', 'A'], ['ऐ', 'A'],
  ['b', 'B'], ['bee', 'B'], ['बी', 'B'],
  ['c', 'C'], ['see', 'C'], ['si', 'C'], ['सी', 'C'],
]);

// Delay ke hisse. Ye shabd ke ANDAR bhi dhundhe jate hain,
// isliye mic ki thodi alag spelling bhi pakdi jati hai.
const DELAY_STEMS = [
  'late', 'delay', 'deri',
  'लेट', 'देर',
  'डिले', 'डीले', 'दिले', 'डिलै',
];

const RECEIVED_PHRASES = [
  'aa gaya', 'aa gayi', 'mil gaya', 'received',
  'आ गया', 'आ गई', 'मिल गया', 'मिल गई', 'आगया',
];

const DAY_WORDS = new Set(['din', 'dino', 'day', 'days', 'दिन', 'दिनों', 'दिनो']);

const NUMBER_WORDS = new Map([
  ['ek', 1], ['one', 1], ['एक', 1], ['वन', 1],
  ['do', 2], ['two', 2], ['दो', 2], ['टू', 2],
  ['teen', 3], ['three', 3], ['तीन', 3], ['थ्री', 3],
  ['char', 4], ['chaar', 4], ['four', 4], ['चार', 4], ['फोर', 4],
  ['paanch', 5], ['panch', 5], ['five', 5], ['पांच', 5], ['पाँच', 5],
  ['chhe', 6], ['six', 6], ['छह', 6], ['छः', 6],
  ['saat', 7], ['seven', 7], ['सात', 7],
  ['aath', 8], ['eight', 8], ['आठ', 8],
  ['nau', 9], ['nine', 9], ['नौ', 9],
  ['das', 10], ['ten', 10], ['दस', 10],
]);

// ---- Chhote helper functions ----

// Text ko chhote shabdon me todta hai
function splitWords(text) {
  return text.toLowerCase().split(/[^\p{L}\p{M}\p{N}]+/u).filter(Boolean);
}

// "project" ke baad wala shabd A, B ya C ho to wahi project hai
function findProject(words) {
  for (let i = 0; i < words.length - 1; i++) {
    if (PROJECT_WORDS.includes(words[i]) && LETTERS.has(words[i + 1])) {
      return LETTERS.get(words[i + 1]);
    }
  }
  return null;
}

function findIntent(words) {
  const sentence = ` ${words.join(' ')} `;

  // Pehle delay check hota hai, taaki "late ho gaya" received na samjha jaye
  if (DELAY_STEMS.some((s) => sentence.includes(s))) return 'DELAY';

  if (RECEIVED_PHRASES.some((p) => sentence.includes(` ${p} `))) return 'RECEIVED';

  return null;
}

// Shabd ko number banata hai: "2" -> 2, "do" -> 2, "random" -> null
function toNumber(word) {
  if (/^\d+$/.test(word)) return Number(word);
  return NUMBER_WORDS.get(word) ?? null;
}

// "din" ya "days" ke theek pehle wala number dhundhta hai
function findDays(words) {
  for (let i = 1; i < words.length; i++) {
    if (DAY_WORDS.has(words[i])) {
      const n = toNumber(words[i - 1]);
      if (n !== null && n >= 1 && n <= 60) return n;
    }
  }
  return null;
}

// ---- Main functions ----

function parseCommand(text) {
  const words = splitWords(text);
  return {
    project: findProject(words),
    intent: findIntent(words),
    days: findDays(words),
  };
}

function resolveCommand(text, context = {}) {
  const parsed = parseCommand(text);
  const words = splitWords(text);

  // Poora text sirf ek shabd ho to context ke hisaab se maano
  if (words.length === 1) {
    if (parsed.project === null && context.project == null && LETTERS.has(words[0])) {
      parsed.project = LETTERS.get(words[0]);
    }
    if (context.intent === 'DELAY' && context.days == null && toNumber(words[0]) !== null) {
      parsed.days = toNumber(words[0]);
    }
  }

  const data = {
    project: parsed.project ?? context.project ?? null,
    intent: parsed.intent ?? context.intent ?? null,
    days: parsed.days ?? context.days ?? null,
  };

  if (data.intent === null) {
    return { status: 'UNCLEAR', message: 'Delay karna hai ya material aa gaya?', data };
  }
  if (data.project === null) {
    return { status: 'NEED_PROJECT', message: 'Kaunsa project?', data };
  }
  if (data.intent === 'DELAY' && data.days === null) {
    return { status: 'NEED_DAYS', message: 'Kitne din?', data };
  }

  const message = data.intent === 'DELAY'
    ? `Project ${data.project} ki delivery ${data.days} din aage kar doon?`
    : `Project ${data.project} ka material aa gaya, sahi hai?`;
  return { status: 'CONFIRM', message, data };
}

module.exports = { parseCommand, resolveCommand };