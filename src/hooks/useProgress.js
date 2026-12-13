import { useState, useEffect } from 'react';

const STORAGE_KEY = 'koyo_assimil_progress_v1';

export function useProgress() {
  const [progress, setProgress] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved
        ? JSON.parse(saved)
        : { completedPassive: [], completedActive: [], streak: 1, lastStudy: null };
    } catch {
      return { completedPassive: [], completedActive: [], streak: 1, lastStudy: null };
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  const currentPassiveId = progress.completedPassive.length + 1;
  const currentActiveId = currentPassiveId >= 8 ? currentPassiveId - 7 : null;

  const markPassiveDone = (lessonId) => {
    setProgress((prev) => ({
      ...prev,
      completedPassive: [...new Set([...prev.completedPassive, lessonId])],
      lastStudy: new Date().toISOString(),
    }));
  };

  const markActiveDone = (lessonId) => {
    setProgress((prev) => ({
      ...prev,
      completedActive: [...new Set([...prev.completedActive, lessonId])],
    }));
  };

  return { progress, currentPassiveId, currentActiveId, markPassiveDone, markActiveDone };
}
