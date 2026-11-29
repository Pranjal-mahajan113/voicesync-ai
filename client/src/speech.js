// Server ka jawab bolkar sunata hai (Speech Synthesis).
const VOICE_LANG = 'hi-IN'; // awaaz ajeeb lage to 'en-IN' bhi try karein

export function speak(text) {
  if (!('speechSynthesis' in window) || !text) return;
  window.speechSynthesis.cancel(); // pichhli awaaz roko
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = VOICE_LANG;
  utterance.rate = 0.95;
  window.speechSynthesis.speak(utterance);
}