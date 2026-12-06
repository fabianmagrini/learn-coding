import { useCallback, useEffect, useMemo, useState } from "react";
import type { Lesson, LessonProgress } from "../learning/schema";
import {
  createLessonProgress,
  createLessonProgressStore,
  serializeLessonProgress,
} from "../learning/progress";

export function useLessonProgress(lesson: Lesson) {
  const store = useMemo(
    () =>
      createLessonProgressStore({
        getItem: (key) => window.localStorage.getItem(key),
        setItem: (key, value) => window.localStorage.setItem(key, value),
        removeItem: (key) => window.localStorage.removeItem(key),
      }),
    [],
  );
  const fresh = useCallback(
    () => createLessonProgress(lesson.id, lesson.sections[0].id),
    [lesson],
  );
  const [progress, setProgress] = useState<LessonProgress>(
    () => store.load(lesson.id) ?? fresh(),
  );
  const [storageAvailable, setStorageAvailable] = useState(true);

  const [persist, setPersist] = useState(false);
  useEffect(() => {
    if (persist) setStorageAvailable(store.save(progress));
  }, [persist, progress, store]);

  const update = useCallback((change: Partial<LessonProgress>) => {
    setPersist(true);
    setProgress((current) => ({
      ...current,
      ...change,
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const reset = useCallback(() => {
    setStorageAvailable(store.remove(lesson.id));
    setPersist(false);
    setProgress(fresh());
  }, [fresh, lesson.id, store]);

  return {
    progress,
    update,
    reset,
    storageAvailable,
    progressJson: serializeLessonProgress(progress),
  } as const;
}
