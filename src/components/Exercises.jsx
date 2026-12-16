import { useState } from 'react';
import { Volume2, Eye, CheckCircle2 } from 'lucide-react';

export default function Exercises({ exercises, speak }) {
  const [revealedVersion, setRevealedVersion] = useState({});
  const [inputs, setInputs] = useState({});
  const [checked, setChecked] = useState({});

  if (!exercises) return null;

  return (
    <div className="space-y-6">
      <section className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500">
          1. Version — Comprenez ces phrases
        </h3>
        {exercises.version.map((item, idx) => (
          <div
            key={idx}
            className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 space-y-2"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="font-bold text-base">{item.jp}</p>
              <button
                onClick={() => speak(item.jp, 0.95, idx % 2 === 0 ? 'A' : 'B')}
                className="p-2 rounded-full bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
            {revealedVersion[idx] ? (
              <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
                {item.fr}
              </p>
            ) : (
              <button
                onClick={() => setRevealedVersion((p) => ({ ...p, [idx]: true }))}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-600 dark:text-red-400"
              >
                <Eye className="w-3.5 h-3.5" /> Voir la traduction
              </button>
            )}
          </div>
        ))}
      </section>

      <section className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500">
          2. Thème — Complétez en japonais
        </h3>
        {exercises.theme.map((item, idx) => {
          const val = (inputs[idx] || '').trim();
          const isCorrect = val === item.answer || val.toLowerCase() === item.hint.toLowerCase();

          return (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 space-y-2.5"
            >
              <p className="text-sm font-semibold">{item.prompt}</p>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputs[idx] || ''}
                  onChange={(e) => {
                    setInputs((p) => ({ ...p, [idx]: e.target.value }));
                    setChecked((p) => ({ ...p, [idx]: false }));
                  }}
                  placeholder={`Ex: ${item.hint}`}
                  className="flex-1 px-3 py-2 rounded-xl text-sm bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 focus:outline-none focus:border-red-500"
                />
                <button
                  onClick={() => setChecked((p) => ({ ...p, [idx]: true }))}
                  className="px-3.5 py-2 rounded-xl bg-red-600 text-white text-xs font-bold"
                >
                  Vérifier
                </button>
              </div>

              {checked[idx] && (
                <div className="flex items-center justify-between text-xs pt-1">
                  <span
                    className={`font-bold flex items-center gap-1 ${
                      isCorrect ? 'text-emerald-600' : 'text-amber-600'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Réponse : {item.answer} ({item.hint})
                  </span>
                  <button
                    onClick={() => speak(item.answer, 0.95, 'A')}
                    className="text-red-600 font-semibold underline"
                  >
                    Écouter
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </section>
    </div>
  );
}
