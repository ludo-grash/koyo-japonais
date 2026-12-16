import { useState } from 'react';
import { Eye, Volume2, CheckCircle2, RotateCcw } from 'lucide-react';

export default function ActiveWave({ lesson, speak, isActiveDone, onCompleteActive }) {
  const items =
    lesson.type === 'review'
      ? lesson.sections.flatMap((s) => s.examples)
      : lesson.lines || [];

  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);

  if (items.length === 0) return null;

  const current = items[index];
  const currentSpeaker = current.speaker || (index % 2 === 0 ? 'A' : 'B');
  const isLast = index === items.length - 1;

  const handleNext = () => {
    setRevealed(false);
    setIndex((prev) => (prev + 1) % items.length);
  };

  return (
    <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-amber-200 dark:border-amber-900/50 space-y-5">
      <div className="flex items-center justify-between text-xs font-bold text-amber-700 dark:text-amber-400">
        <span>2ème Vague • Traduction active</span>
        <span>
          Phrase {index + 1} / {items.length}
        </span>
      </div>

      <div className="p-4 rounded-2xl bg-amber-50/70 dark:bg-amber-950/20 space-y-1">
        <span className="text-[11px] uppercase font-bold text-stone-400">
          Traduisez à voix haute en japonais :
        </span>
        <p className="text-lg font-bold text-stone-900 dark:text-stone-100">{current.fr}</p>
      </div>

      {!revealed ? (
        <button
          onClick={() => {
            setRevealed(true);
            speak(current.jp, 0.95, currentSpeaker);
          }}
          className="w-full py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm flex items-center justify-center gap-2 transition"
        >
          <Eye className="w-4 h-4" />
          Révéler et écouter la réponse
        </button>
      ) : (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-stone-50 dark:bg-slate-800/80 border border-stone-200 dark:border-slate-700 flex items-center justify-between gap-3">
            <div>
              <p className="text-lg font-bold">{current.jp}</p>
              {current.kana && <p className="text-xs text-stone-500">{current.kana}</p>}
              <p className="text-xs font-medium text-red-600 dark:text-red-400 mt-0.5">
                {current.romaji}
              </p>
            </div>
            <button
              onClick={() => speak(current.jp, 0.95, currentSpeaker)}
              className="p-2.5 rounded-full bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300 shrink-0"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleNext}
              className="flex-1 py-3 rounded-2xl bg-stone-200 dark:bg-slate-800 font-bold text-sm flex items-center justify-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" />
              {isLast ? 'Recommencer' : 'Phrase suivante'}
            </button>
            <button
              onClick={onCompleteActive}
              className={`flex-1 py-3 rounded-2xl font-bold text-sm flex items-center justify-center gap-1.5 text-white ${
                isActiveDone ? 'bg-emerald-600' : 'bg-amber-600 hover:bg-amber-700'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {isActiveDone ? 'Validée' : 'Valider la 2e Vague'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
