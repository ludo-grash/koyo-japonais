import { useState, useCallback, useEffect, useRef } from 'react';

export function useSpeech() {
  const [speaking, setSpeaking] = useState(false);
  const [activeLineIdx, setActiveLineIdx] = useState(null);
  const [voices, setVoices] = useState([]);
  const sequenceIdRef = useRef(0);

  useEffect(() => {
    if (!('speechSynthesis' in window)) return;

    const updateVoices = () => {
      const all = window.speechSynthesis.getVoices();
      const jaVoices = all.filter((v) =>
        v.lang && v.lang.toLowerCase().startsWith('ja')
      );
      setVoices(jaVoices);
    };

    updateVoices();
    window.speechSynthesis.addEventListener('voiceschanged', updateVoices);
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', updateVoices);
    };
  }, []);

  const pickVoiceAndPitch = useCallback(
    (speaker = 'A') => {
      const isB = speaker === 'B';
      if (voices.length === 0) {
        return { voice: null, pitch: isB ? 0.82 : 1.15 };
      }

      // Sépare si possible les voix féminines et masculines japonaises installées
      const femaleHints = ['kyoko', 'haruka', 'nanami', 'ayumi', 'sayaka', 'o-ren', 'female', 'woman'];
      const maleHints = ['otoya', 'ichiro', 'keita', 'daichi', 'naoki', 'hattori', 'male', 'man'];

      const femaleVoice = voices.find((v) =>
        femaleHints.some((h) => v.name.toLowerCase().includes(h))
      );
      const maleVoice = voices.find((v) =>
        maleHints.some((h) => v.name.toLowerCase().includes(h))
      );

      if (femaleVoice && maleVoice && femaleVoice.name !== maleVoice.name) {
        return {
          voice: isB ? maleVoice : femaleVoice,
          pitch: 1.0,
        };
      }

      if (voices.length >= 2) {
        return {
          voice: isB ? voices[1] : voices[0],
          pitch: isB ? 0.9 : 1.1,
        };
      }

      // Si une seule voix japonaise est dispo sur l'appareil, variation nette de hauteur (pitch)
      return {
        voice: voices[0],
        pitch: isB ? 0.8 : 1.18,
      };
    },
    [voices]
  );

  const stop = useCallback(() => {
    sequenceIdRef.current += 1;
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
    setActiveLineIdx(null);
  }, []);

  const speak = useCallback(
    (text, rate = 1.0, speaker = 'A') => {
      if (!('speechSynthesis' in window)) return;
      sequenceIdRef.current += 1;
      window.speechSynthesis.cancel();
      setActiveLineIdx(null);

      const { voice, pitch } = pickVoiceAndPitch(speaker);
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ja-JP';
      if (voice) utterance.voice = voice;
      utterance.rate = rate;
      utterance.pitch = pitch;

      utterance.onstart = () => setSpeaking(true);
      utterance.onend = () => setSpeaking(false);
      utterance.onerror = () => setSpeaking(false);

      window.speechSynthesis.speak(utterance);
    },
    [pickVoiceAndPitch]
  );

  const speakDialogue = useCallback(
    (lines, rate = 1.0) => {
      if (!('speechSynthesis' in window) || !lines || lines.length === 0) return;
      sequenceIdRef.current += 1;
      const currentSeq = sequenceIdRef.current;
      window.speechSynthesis.cancel();
      setSpeaking(true);

      const playIndex = (idx) => {
        if (sequenceIdRef.current !== currentSeq) return;
        if (idx >= lines.length) {
          setSpeaking(false);
          setActiveLineIdx(null);
          return;
        }

        const line = lines[idx];
        const speaker = line.speaker || (idx % 2 === 0 ? 'A' : 'B');
        const { voice, pitch } = pickVoiceAndPitch(speaker);

        const utterance = new SpeechSynthesisUtterance(line.jp);
        utterance.lang = 'ja-JP';
        if (voice) utterance.voice = voice;
        utterance.rate = rate;
        utterance.pitch = pitch;

        utterance.onstart = () => {
          if (sequenceIdRef.current === currentSeq) {
            setActiveLineIdx(idx);
          }
        };

        utterance.onend = () => {
          if (sequenceIdRef.current !== currentSeq) return;
          setTimeout(() => playIndex(idx + 1), 320);
        };

        utterance.onerror = () => {
          if (sequenceIdRef.current === currentSeq) {
            setSpeaking(false);
            setActiveLineIdx(null);
          }
        };

        window.speechSynthesis.speak(utterance);
      };

      playIndex(0);
    },
    [pickVoiceAndPitch]
  );

  return { speak, speakDialogue, stop, speaking, activeLineIdx, voiceCount: voices.length };
}
