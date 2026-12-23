import { useEffect, useMemo, useState } from 'react';

export function useSpeech() {
  const [voices, setVoices] = useState([]);
  const [femaleVoiceURI, setFemaleVoiceURI] = useState('');
  const [maleVoiceURI, setMaleVoiceURI] = useState('');

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    const loadVoices = () => {
      const jpVoices = window.speechSynthesis
        .getVoices()
        .filter((v) => v.lang && v.lang.toLowerCase().startsWith('ja'));

      setVoices(jpVoices);

      if (jpVoices.length > 0) {
        const femaleGuess =
          jpVoices.find((v) => /kyoko|haruka|nanami|sayaka|female|woman/i.test(v.name)) ||
          jpVoices[0];
        const maleGuess =
          jpVoices.find((v) => /otoya|ichiro|keita|takumi|male|man/i.test(v.name)) ||
          jpVoices[1] ||
          jpVoices[0];

        setFemaleVoiceURI((prev) => prev || femaleGuess.voiceURI);
        setMaleVoiceURI((prev) => prev || maleGuess.voiceURI);
      }
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, []);

  const voiceMap = useMemo(() => {
    const map = new Map();
    for (const v of voices) map.set(v.voiceURI, v);
    return map;
  }, [voices]);

  const speak = (text, speaker = 'A', rate = 0.92) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ja-JP';

    const chosenURI = speaker === 'A' ? femaleVoiceURI : maleVoiceURI;
    const voice = voiceMap.get(chosenURI);
    if (voice) utterance.voice = voice;

    const hasDistinctVoices =
      voices.length >= 2 && femaleVoiceURI && maleVoiceURI && femaleVoiceURI !== maleVoiceURI;

    if (hasDistinctVoices) {
      utterance.rate = rate;
      utterance.pitch = 1.0;
    } else {
      // Secours quand le pack japonais n'expose qu'une voix sur Android
      utterance.rate = speaker === 'A' ? rate : Math.min(1.15, rate + 0.05);
      utterance.pitch = speaker === 'A' ? 1.12 : 0.82;
    }

    window.speechSynthesis.speak(utterance);
  };

  return {
    voices,
    femaleVoiceURI,
    maleVoiceURI,
    setFemaleVoiceURI,
    setMaleVoiceURI,
    speak
  };
}