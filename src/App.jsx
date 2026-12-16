import { useState } from 'react';
import { LESSONS } from './data/lessons';
import { useProgress } from './hooks/useProgress';
import { useSpeech } from './hooks/useSpeech';
import Dashboard from './components/Dashboard';
import LessonView from './components/LessonView';

export default function App() {
  const [selected, setSelected] = useState(null);
  const { progress, currentPassiveId, currentActiveId, markPassiveDone, markActiveDone } =
    useProgress();
  const { speak, speakDialogue, stop, speaking, activeLineIdx } = useSpeech();

  const activeLesson = selected ? LESSONS.find((l) => l.id === selected.id) : null;

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 dark:bg-slate-950 dark:text-stone-100">
      <div className="max-w-2xl mx-auto px-4 py-6">
        {!activeLesson ? (
          <Dashboard
            lessons={LESSONS}
            progress={progress}
            currentPassiveId={currentPassiveId}
            currentActiveId={currentActiveId}
            speak={speak}
            onSelectLesson={(id, tab = 'dialogue') => setSelected({ id, tab })}
          />
        ) : (
          <LessonView
            lesson={activeLesson}
            initialTab={selected.tab}
            speak={speak}
            speakDialogue={speakDialogue}
            stop={stop}
            speaking={speaking}
            activeLineIdx={activeLineIdx}
            isPassiveDone={progress.completedPassive.includes(activeLesson.id)}
            isActiveDone={progress.completedActive.includes(activeLesson.id)}
            onBack={() => {
              stop();
              setSelected(null);
            }}
            onCompletePassive={() => markPassiveDone(activeLesson.id)}
            onCompleteActive={() => markActiveDone(activeLesson.id)}
          />
        )}
      </div>
    </div>
  );
}
