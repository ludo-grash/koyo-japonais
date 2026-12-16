import { useState } from 'react';
import { HIRAGANA, KATAKANA } from '../data/kana';

export default function KanaChart({ speak }) {
  const [mode, setMode] = useState('hiragana');
  const list = mode === 'hiragana' ? HIRAGANA : KATAKANA;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-xs text-stone-500 dark:text-stone-400">
          Touchez un caractère pour entendre sa prononciation.
        </p>
        <div className="flex gap-1 p-1 rounded-xl bg-stone-200/70 dark:bg-slate-900 text-xs font-bold">
          <button
            onClick={() => setMode('hiragana')}
            className={`px-3 py-1 rounded-lg ${
              mode === 'hiragana' ? 'bg-white dark:bg-slate-800 text-red-600' : 'text-stone-500'
            }`}
          >
            Hiragana
          </button>
          <button
            onClick={() => setMode('katakana')}
            className={`px-3 py-1 rounded-lg ${
              mode === 'katakana' ? 'bg-white dark:bg-slate-800 text-red-600' : 'text-stone-500'
            }`}
          >
            Katakana
          </button>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-2">
        {list.map((k, idx) =>
          k.char ? (
            <button
              key={idx}
              onClick={() => speak(k.char, 0.9, 'A')}
              className="p-3 rounded-2xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 hover:border-red-400 flex flex-col items-center justify-center transition"
            >
              <span className="text-xl font-bold">{k.char}</span>
              <span className="text-[11px] text-stone-500 mt-0.5">{k.romaji}</span>
            </button>
          ) : (
            <div key={idx} />
          )
        )}
      </div>
    </div>
  );
}
