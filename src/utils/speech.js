const FEMALE_VOICE_HINTS = [
  'female',
  'woman',
  'neerja',
  'heera',
  'kavya',
  'asha',
  'priya',
  'ananya',
  'lekha',
  'veena',
  'aditi',
  'raveena',
  'aria',
  'jenny',
  'zira',
  'hazel',
  'libby',
  'sonia',
  'samantha',
  'victoria',
  'karen',
  'serena',
  'fiona',
  'moira',
  'tessa',
  'susan',
  'kate',
  'ava',
  'allison',
  'emma',
  'olivia',
  'clara',
  'chloe',
  'natasha',
  'google us english',
  'google uk english female',
];

const MALE_VOICE_HINTS = [
  'male',
  'ravi',
  'prabhat',
  'hemant',
  'david',
  'mark',
  'george',
  'daniel',
  'ryan',
  'thomas',
  'arthur',
  'oliver',
  'guy',
  'andrew',
  'brian',
  'christopher',
  'eric',
  'roger',
  'steffan',
  'alex',
  'fred',
];

let cachedVoices = [];
let activeSpeechToken = 0;
let pendingCleanup = null;

export function isSpeechSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

function includesHint(name, hints) {
  const lower = (name || '').toLowerCase();
  return hints.some((hint) => {
    const pattern = new RegExp(`(^|[^a-z])${hint}([^a-z]|$)`, 'i');
    return pattern.test(lower);
  });
}

function isEnglishVoice(voice) {
  return /^en([-_]|$)/i.test(voice?.lang || '');
}

function isEnInVoice(voice) {
  return /^en[-_]IN/i.test(voice?.lang || '');
}

export function selectPreferredVoice(voices = []) {
  const englishVoices = voices.filter(isEnglishVoice);
  if (englishVoices.length === 0) return null;

  const isFemale = (v) => includesHint(v.name, FEMALE_VOICE_HINTS);
  const isMale = (v) => includesHint(v.name, MALE_VOICE_HINTS);

  // 1. Prefer female-sounding en-IN voices (boost Natural/Online if present)
  const enInFemale = englishVoices.filter((v) => isEnInVoice(v) && isFemale(v) && !isMale(v));
  if (enInFemale.length > 0) {
    return (
      enInFemale.find((v) => /natural|online|google/i.test(v.name)) || enInFemale[0]
    );
  }

  // 2. Next prefer any en-IN voice that is not explicitly male-sounding
  const enInNeutral = englishVoices.filter((v) => isEnInVoice(v) && !isMale(v));
  if (enInNeutral.length > 0) {
    return (
      enInNeutral.find((v) => /natural|online|google/i.test(v.name)) || enInNeutral[0]
    );
  }

  // 3. Otherwise prefer a clear, friendly female-sounding English voice
  const otherFemale = englishVoices.filter((v) => isFemale(v) && !isMale(v));
  if (otherFemale.length > 0) {
    return (
      otherFemale.find((v) => /natural|online|google/i.test(v.name)) || otherFemale[0]
    );
  }

  // 4. Otherwise fall back to any non-male English voice or null (browser default)
  const neutralEnglish = englishVoices.filter((v) => !isMale(v));
  if (neutralEnglish.length > 0) {
    return neutralEnglish.find((v) => v.default) || neutralEnglish[0];
  }

  return null;
}

function refreshVoices() {
  if (!isSpeechSupported()) return [];
  const voices = window.speechSynthesis.getVoices();
  if (voices && voices.length > 0) {
    cachedVoices = voices;
  }
  return cachedVoices;
}

if (isSpeechSupported()) {
  refreshVoices();
  if (typeof window.speechSynthesis.addEventListener === 'function') {
    window.speechSynthesis.addEventListener('voiceschanged', refreshVoices);
  } else {
    window.speechSynthesis.onvoiceschanged = refreshVoices;
  }
}

function clearPendingWaiter() {
  if (typeof pendingCleanup === 'function') {
    pendingCleanup();
    pendingCleanup = null;
  }
}

function speakNow(text, voices) {
  if (!isSpeechSupported()) return;

  const utterance = new SpeechSynthesisUtterance(text);
  const preferredVoice = selectPreferredVoice(voices);

  if (preferredVoice) {
    utterance.voice = preferredVoice;
    utterance.lang = preferredVoice.lang;
  }

  utterance.rate = 0.87;
  utterance.pitch = 1.08;
  window.speechSynthesis.speak(utterance);
}

export function speakText(text, onUnsupported) {
  if (!isSpeechSupported()) {
    if (typeof onUnsupported === 'function') {
      onUnsupported();
    }
    return false;
  }

  clearPendingWaiter();
  activeSpeechToken += 1;
  const currentToken = activeSpeechToken;

  window.speechSynthesis.cancel();

  const voices = refreshVoices();
  if (voices.length > 0) {
    speakNow(text, voices);
    return true;
  }

  // Wait briefly for voiceschanged if the browser hasn't populated voices yet
  let finished = false;
  let timerId = null;

  const finalize = () => {
    if (finished) return;
    finished = true;
    clearPendingWaiter();
    if (currentToken !== activeSpeechToken) return;
    const loadedVoices = refreshVoices();
    speakNow(text, loadedVoices);
  };

  const onVoicesChanged = () => {
    const loaded = refreshVoices();
    if (loaded.length > 0) {
      finalize();
    }
  };

  if (typeof window.speechSynthesis.addEventListener === 'function') {
    window.speechSynthesis.addEventListener('voiceschanged', onVoicesChanged);
  }
  timerId = window.setTimeout(finalize, 250);

  pendingCleanup = () => {
    if (timerId !== null) {
      window.clearTimeout(timerId);
    }
    if (typeof window.speechSynthesis.removeEventListener === 'function') {
      window.speechSynthesis.removeEventListener('voiceschanged', onVoicesChanged);
    }
  };

  return true;
}

export function stopSpeech() {
  clearPendingWaiter();
  activeSpeechToken += 1;
  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
}
