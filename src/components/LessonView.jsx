import { useState } from 'react';
import {
  ArrowLeft,
  Volume2,
  Square,
  Eye,
  EyeOff,
  CheckCircle2,
  Info,
  BookOpen,
  PenTool,
  Repeat,
  List,
  Compass,
  Landmark,
  History
} from 'lucide-react';
import Exercises from './Exercises';
import ActiveWave from './ActiveWave';

export default function LessonView({
  lesson,
  initialTab = 'dialogue',
  speak,
  speakDialogue,
  stop,
  speaking,
  activeLineIdx,
  isPassiveDone,
  isActiveDone,
  onBack,
  onCompletePassive,
  onCompleteActive
}) {
  const [subTab, setSubTab] = useState(initialTab);
  const [showKana, setShowKana] = useState(true);
  const [showRomaji, setShowRomaji] = useState(true);
  const [showLiteral, setShowLiteral] = useState(true);
  const [rate, setRate] = useState(1.0);
  const [openNotes, setOpenNotes] = useState({});

  const isReview = lesson.type === 'review';

  const toggleNote = (idx) => {
    setOpenNotes((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const playAll = () => {
    if (!lesson.lines) return;
    speakDialogue(lesson.lines, rate);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-2">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone-600 dark:text-stone-300 hover:text-red-600 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Retour
        </button>

        {!isReview && (
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setRate(rate === 1.0 ? 0.75 : 1.0)}
              className="px-2.5 py-1 rounded-lg text-xs font-bold bg-stone-200/80 dark:bg-slate-800 text-stone-700 dark:text-stone-300"
            >
              Vitesse : {rate === 1.0 ? '1x' : '0.75x'}
            </button>
            {speaking ? (
              <button
                onClick={stop}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-bold bg-red-600 text-white"
              >
                <Square className="w-3.5 h-3.5 fill-current" /> Stop
              </button>
            ) : (
              <button
                onClick={playAll}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-bold bg-red-600 text-white hover:bg-red-700"
              >
                <Volume2 className="w-3.5 h-3.5" /> Tout écouter
              </button>
            )}
          </div>
        )}
      </div>

      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-red-600 dark:text-red-400">
          Leçon {lesson.id} {isReview ? '• Synthèse Grammaticale' : '• Dialogue'}
        </span>
        <h1 className="text-2xl font-bold mt-0.5">{lesson.title}</h1>
        <p className="text-sm text-stone-500 dark:text-stone-400">{lesson.subtitle}</p>
      </div>

      <div className="grid grid-cols-4 gap-1 p-1 rounded-2xl bg-stone-200/70 dark:bg-slate-900 text-xs font-semibold">
        <button
          onClick={() => setSubTab('dialogue')}
          className={`flex items-center justify-center gap-1 py-2 rounded-xl transition ${
            subTab === 'dialogue'
              ? 'bg-white dark:bg-slate-800 text-red-600 dark:text-red-400 shadow-2xs'
              : 'text-stone-600 dark:text-stone-400'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>{isReview ? 'Synthèse' : 'Leçon'}</span>
        </button>
        <button
          onClick={() => setSubTab('exercises')}
          className={`flex items-center justify-center gap-1 py-2 rounded-xl transition ${
            subTab === 'exercises'
              ? 'bg-white dark:bg-slate-800 text-red-600 dark:text-red-400 shadow-2xs'
              : 'text-stone-600 dark:text-stone-400'
          }`}
        >
          <PenTool className="w-3.5 h-3.5" />
          <span>Exercices</span>
        </button>
        <button
          onClick={() => setSubTab('active')}
          className={`flex items-center justify-center gap-1 py-2 rounded-xl transition ${
            subTab === 'active'
              ? 'bg-white dark:bg-slate-800 text-amber-600 dark:text-amber-400 shadow-2xs'
              : 'text-stone-600 dark:text-stone-400'
          }`}
        >
          <Repeat className="w-3.5 h-3.5" />
          <span>Active</span>
        </button>
        <button
          onClick={() => setSubTab('vocab')}
          className={`flex items-center justify-center gap-1 py-2 rounded-xl transition ${
            subTab === 'vocab'
              ? 'bg-white dark:bg-slate-800 text-red-600 dark:text-red-400 shadow-2xs'
              : 'text-stone-600 dark:text-stone-400'
          }`}
        >
          <List className="w-3.5 h-3.5" />
          <span>Lexique</span>
        </button>
      </div>

      {subTab === 'dialogue' && (
        <div className="space-y-4">
          {lesson.guide && (
            <div className="p-4 rounded-2xl bg-sky-50/80 dark:bg-sky-950/30 border border-sky-200/80 dark:border-sky-900/50 space-y-2.5">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-800 dark:text-sky-300">
                <Compass className="w-4 h-4" />
                Ce qu’on apprend & Structure
              </div>
              <p className="text-xs text-stone-700 dark:text-stone-300 leading-relaxed">
                {lesson.guide.goal}
              </p>
              <div className="px-3 py-2 rounded-xl bg-white/90 dark:bg-slate-900/80 border border-sky-200/60 dark:border-sky-800/60 font-mono text-xs font-semibold text-sky-900 dark:text-sky-200">
                {lesson.guide.formula}
              </div>
              <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                {lesson.guide.breakdown}
              </p>
              {lesson.guide.recap && (
                <div className="flex items-center gap-1.5 pt-1 text-[11px] font-medium text-sky-700 dark:text-sky-400">
                  <History className="w-3.5 h-3.5 shrink-0" />
                  <span>{lesson.guide.recap}</span>
                </div>
              )}
            </div>
          )}

          {isReview ? (
            <div className="space-y-4">
              {lesson.sections.map((sec, i) => (
                <div
                  key={i}
                  className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 space-y-2.5"
                >
                  <h3 className="font-bold text-base text-amber-700 dark:text-amber-400">
                    {sec.heading}
                  </h3>
                  <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                    {sec.explanation}
                  </p>
                  <div className="space-y-2 pt-1">
                    {sec.examples.map((ex, j) => (
                      <div
                        key={j}
                        className="p-3 rounded-xl bg-stone-50 dark:bg-slate-800/70 flex items-center justify-between gap-3"
                      >
                        <div>
                          <div className="font-bold text-sm">{ex.jp}</div>
                          <div className="text-xs text-stone-500">{ex.romaji}</div>
                          <div className="text-xs text-stone-700 dark:text-stone-300 mt-0.5">
                            {ex.fr}
                          </div>
                        </div>
                        <button
                          onClick={() => speak(ex.jp, rate, 'A')}
                          className="p-2 rounded-full bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300 shrink-0"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setShowKana(!showKana)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border ${
                    showKana
                      ? 'bg-red-50 border-red-200 text-red-700 dark:bg-red-950/40 dark:border-red-900 dark:text-red-300'
                      : 'border-stone-200 dark:border-slate-800 text-stone-500'
                  }`}
                >
                  {showKana ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />} Kana
                </button>
                <button
                  onClick={() => setShowRomaji(!showRomaji)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border ${
                    showRomaji
                      ? 'bg-red-50 border-red-200 text-red-700 dark:bg-red-950/40 dark:border-red-900 dark:text-red-300'
                      : 'border-stone-200 dark:border-slate-800 text-stone-500'
                  }`}
                >
                  {showRomaji ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />} Rōmaji
                </button>
                <button
                  onClick={() => setShowLiteral(!showLiteral)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border ${
                    showLiteral
                      ? 'bg-red-50 border-red-200 text-red-700 dark:bg-red-950/40 dark:border-red-900 dark:text-red-300'
                      : 'border-stone-200 dark:border-slate-800 text-stone-500'
                  }`}
                >
                  {showLiteral ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />} Mot-à-mot
                </button>
              </div>

              <div className="space-y-3">
                {lesson.lines.map((line, idx) => {
                  const speaker = line.speaker || (idx % 2 === 0 ? 'A' : 'B');
                  const isB = speaker === 'B';
                  const isPlayingThis = activeLineIdx === idx;

                  return (
                    <div
                      key={idx}
                      className={`p-4 rounded-2xl border transition space-y-2 ${
                        isPlayingThis
                          ? 'bg-red-50/70 dark:bg-red-950/30 border-red-400 dark:border-red-700 shadow-xs'
                          : 'bg-white dark:bg-slate-900 border-stone-200/90 dark:border-slate-800'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span
                              title={isB ? 'Voix B (grave)' : 'Voix A (claire)'}
                              className={`inline-flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-bold shrink-0 ${
                                isB
                                  ? 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300'
                                  : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                              }`}
                            >
                              {speaker}
                            </span>
                            <p className="text-lg font-bold leading-snug">{line.jp}</p>
                          </div>
                          {showKana && line.kana !== line.jp && (
                            <p className="text-xs text-stone-500 dark:text-stone-400 pl-7">
                              {line.kana}
                            </p>
                          )}
                          {showRomaji && (
                            <p className="text-xs font-medium text-red-600 dark:text-red-400 pl-7">
                              {line.romaji}
                            </p>
                          )}
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          {line.notes && line.notes.length > 0 && (
                            <button
                              onClick={() => toggleNote(idx)}
                              className={`p-2 rounded-full transition ${
                                openNotes[idx]
                                  ? 'bg-amber-500 text-white'
                                  : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                              }`}
                              title="Notes grammaticales"
                            >
                              <Info className="w-4 h-4" />
                            </button>
                          )}
                          <button
                            onClick={() => speak(line.jp, rate, speaker)}
                            className={`p-2 rounded-full transition ${
                              isB
                                ? 'bg-sky-100 text-sky-700 hover:bg-sky-200 dark:bg-sky-950 dark:text-sky-300'
                                : 'bg-rose-100 text-rose-700 hover:bg-rose-200 dark:bg-rose-950 dark:text-rose-300'
                            }`}
                            title={`Écouter la réplique (Voix ${speaker})`}
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-stone-100 dark:border-slate-800 pl-7 space-y-0.5">
                        <p className="text-sm font-medium text-stone-800 dark:text-stone-200">
                          {line.fr}
                        </p>
                        {showLiteral && line.literal && (
                          <p className="text-xs italic text-stone-500 dark:text-stone-400">
                            Litt. : {line.literal}
                          </p>
                        )}
                      </div>

                      {openNotes[idx] && line.notes && (
                        <div className="mt-2 ml-7 p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-900/50 space-y-1">
                          {line.notes.map((n, nIdx) => (
                            <p key={nIdx} className="text-xs text-amber-950 dark:text-amber-200">
                              • {n}
                            </p>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {lesson.culture && (
            <div className="p-4 rounded-2xl bg-indigo-50/75 dark:bg-indigo-950/30 border border-indigo-200/80 dark:border-indigo-900/50 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-800 dark:text-indigo-300">
                <Landmark className="w-4 h-4" />
                <span>Repère Culture & Histoire • {lesson.culture.title}</span>
              </div>
              <p className="text-xs text-stone-700 dark:text-stone-300 leading-relaxed">
                {lesson.culture.text}
              </p>
            </div>
          )}

          <button
            onClick={onCompletePassive}
            className={`w-full py-3.5 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition ${
              isPassiveDone
                ? 'bg-emerald-600 text-white'
                : 'bg-red-600 hover:bg-red-700 text-white shadow-sm'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            {isPassiveDone
              ? '1ère Vague (Passive) terminée'
              : 'Valider la 1ère Vague (Passive)'}
          </button>
        </div>
      )}

      {subTab === 'exercises' && (
        <Exercises exercises={lesson.exercises} speak={speak} />
      )}

      {subTab === 'active' && (
        <ActiveWave
          lesson={lesson}
          speak={speak}
          isActiveDone={isActiveDone}
          onCompleteActive={onCompleteActive}
        />
      )}

      {subTab === 'vocab' && (
        <div className="space-y-2">
          {(lesson.vocab || []).map((item, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 flex items-center justify-between gap-3"
            >
              <div>
                <div className="font-bold text-base">
                  {item.jp}{' '}
                  <span className="text-xs font-normal text-stone-500">({item.kana})</span>
                </div>
                <div className="text-xs text-red-600 dark:text-red-400">{item.romaji}</div>
                <div className="text-sm text-stone-700 dark:text-stone-300 mt-0.5">{item.fr}</div>
              </div>
              <button
                onClick={() => speak(item.jp, 0.95, 'A')}
                className="p-2.5 rounded-full bg-stone-100 dark:bg-slate-800 text-stone-700 dark:text-stone-300 hover:text-red-600"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
