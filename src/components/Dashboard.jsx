import { useState } from 'react';
import { BookOpen, Sparkles, CheckCircle2, Flame, Grid, Layers, Landmark } from 'lucide-react';
import KanaChart from './KanaChart';

export default function Dashboard({
  lessons,
  progress,
  currentPassiveId,
  currentActiveId,
  onSelectLesson,
  speak
}) {
  const [tab, setTab] = useState('lessons');

  const passiveLesson = lessons.find((l) => l.id === currentPassiveId) || lessons[lessons.length - 1];
  const activeLesson = currentActiveId ? lessons.find((l) => l.id === currentActiveId) : null;

  const totalLessons = lessons.length;
  const completedCount = progress.completedPassive.length;
  const pct = Math.round((completedCount / totalLessons) * 100);

  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-red-600 text-white flex items-center justify-center font-bold text-xl shadow-sm">
            紅
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">Kōyō 紅葉メソッド</h1>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              Japonais intuitif • {totalLessons} Leçons
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 text-xs font-semibold">
          <Flame className="w-4 h-4 fill-current" />
          <span>{progress.streak || 1}j</span>
        </div>
      </header>

      <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-stone-200/70 dark:bg-slate-900">
        <button
          onClick={() => setTab('lessons')}
          className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition ${
            tab === 'lessons'
              ? 'bg-white dark:bg-slate-800 shadow-xs text-red-600 dark:text-red-400'
              : 'text-stone-600 dark:text-stone-400'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          Leçons ({completedCount}/{totalLessons})
        </button>
        <button
          onClick={() => setTab('kana')}
          className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition ${
            tab === 'kana'
              ? 'bg-white dark:bg-slate-800 shadow-xs text-red-600 dark:text-red-400'
              : 'text-stone-600 dark:text-stone-400'
          }`}
        >
          <Grid className="w-4 h-4" />
          Syllabaire Kana
        </button>
      </div>

      {tab === 'kana' ? (
        <KanaChart speak={speak} />
      ) : (
        <>
          <section className="rounded-3xl p-5 bg-white dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-red-600 dark:text-red-400">
                  Programme du jour
                </span>
                <h2 className="text-base font-bold mt-0.5">Votre parcours Assimil</h2>
              </div>
              <span className="text-xs font-semibold text-stone-500">{pct}% complété</span>
            </div>

            <div className="w-full h-2 rounded-full bg-stone-100 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-red-600 transition-all duration-500"
                style={{ width: `${pct}%` }}
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2 pt-1">
              <button
                onClick={() => onSelectLesson(passiveLesson.id, 'dialogue')}
                className="text-left p-4 rounded-2xl bg-red-50/80 hover:bg-red-100/80 dark:bg-red-950/30 dark:hover:bg-red-950/50 border border-red-200/70 dark:border-red-900/50 transition"
              >
                <div className="flex items-center gap-1.5 text-xs font-bold text-red-700 dark:text-red-400 mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  1ère Vague • Passive
                </div>
                <div className="font-bold text-sm">
                  Leçon {passiveLesson.id} : {passiveLesson.title}
                </div>
                <div className="text-xs text-stone-600 dark:text-stone-400 mt-1">
                  Structure, dialogue & exercices
                </div>
              </button>

              {activeLesson ? (
                <button
                  onClick={() => onSelectLesson(activeLesson.id, 'active')}
                  className="text-left p-4 rounded-2xl bg-amber-50/80 hover:bg-amber-100/80 dark:bg-amber-950/30 dark:hover:bg-amber-950/50 border border-amber-200/70 dark:border-amber-900/50 transition"
                >
                  <div className="flex items-center gap-1.5 text-xs font-bold text-amber-700 dark:text-amber-400 mb-1">
                    <Layers className="w-3.5 h-3.5" />
                    2ème Vague • Active
                  </div>
                  <div className="font-bold text-sm">
                    Leçon {activeLesson.id} : {activeLesson.title}
                  </div>
                  <div className="text-xs text-stone-600 dark:text-stone-400 mt-1">
                    Traduire du français vers le japonais
                  </div>
                </button>
              ) : (
                <div className="p-4 rounded-2xl bg-stone-100/70 dark:bg-slate-800/50 border border-stone-200/60 dark:border-slate-800 flex flex-col justify-center">
                  <div className="text-xs font-bold text-stone-500 mb-1">2ème Vague • Active</div>
                  <p className="text-xs text-stone-500 dark:text-stone-400">
                    Se débloque à la <strong>Leçon 8</strong> (reprise active de la Leçon 1).
                  </p>
                </div>
              )}
            </div>
          </section>

          <section className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500 px-1">
              Toutes les leçons
            </h3>
            {lessons.map((lesson) => {
              const isPassiveDone = progress.completedPassive.includes(lesson.id);
              const isActiveDone = progress.completedActive.includes(lesson.id);
              const isReview = lesson.type === 'review';

              return (
                <button
                  key={lesson.id}
                  onClick={() => onSelectLesson(lesson.id, 'dialogue')}
                  className={`w-full text-left p-4 rounded-2xl border transition flex items-center justify-between gap-3 ${
                    isReview
                      ? 'bg-amber-50/50 dark:bg-amber-950/20 border-amber-200/80 dark:border-amber-900/40 hover:border-amber-400'
                      : 'bg-white dark:bg-slate-900 border-stone-200/80 dark:border-slate-800 hover:border-red-300 dark:hover:border-red-800'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 ${
                        isReview
                          ? 'bg-amber-500 text-white'
                          : isPassiveDone
                          ? 'bg-emerald-600 text-white'
                          : 'bg-stone-100 dark:bg-slate-800 text-stone-700 dark:text-stone-300'
                      }`}
                    >
                      {lesson.id}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-sm truncate">{lesson.title}</span>
                        {isReview && (
                          <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-amber-200/80 text-amber-900 dark:bg-amber-900/60 dark:text-amber-200 shrink-0">
                            Révision
                          </span>
                        )}
                        {lesson.culture && (
                          <span
                            title="Contient une bulle culture"
                            className="text-indigo-500 dark:text-indigo-400 shrink-0"
                          >
                            <Landmark className="w-3.5 h-3.5" />
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-stone-500 dark:text-stone-400 truncate">
                        {lesson.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {isPassiveDone && (
                      <span
                        title="Onde Passive complétée"
                        className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                      >
                        <CheckCircle2 className="w-3 h-3" /> 1re
                      </span>
                    )}
                    {isActiveDone && (
                      <span
                        title="Onde Active complétée"
                        className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                      >
                        <CheckCircle2 className="w-3 h-3" /> 2e
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </section>
        </>
      )}
    </div>
  );
}
