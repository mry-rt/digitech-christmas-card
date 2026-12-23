import { useCallback, useEffect, useState } from 'react';

const SCENE_MILLISECONDS = 6500;

/** Current scene of the story. Once started, it moves on by itself until the last one. */
export function useStory(sceneCount) {
  const [isStarted, setIsStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const isLastScene = currentIndex === sceneCount - 1;

  useEffect(() => {
    if (!isStarted || isLastScene) return undefined;

    const timeoutId = setTimeout(() => setCurrentIndex(currentIndex + 1), SCENE_MILLISECONDS);
    return () => clearTimeout(timeoutId);
  }, [currentIndex, isLastScene, isStarted]);

  const start = useCallback(() => setIsStarted(true), []);
  const restart = useCallback(() => setCurrentIndex(0), []);

  return { currentIndex, isStarted, isLastScene, start, goTo: setCurrentIndex, restart };
}
