import { useEffect, useRef } from 'react';
import { createChristmasScene } from '../scene/createChristmasScene';

/** Connects the 3D scene with React and returns a ref with its actions. */
export function useChristmasScene(canvasRef, { shape, isMotionReduced }) {
  const sceneRef = useRef(null);

  useEffect(() => {
    try {
      sceneRef.current = createChristmasScene(canvasRef.current, { isMotionReduced });
    } catch (error) {
      // Without WebGL the story can still be read on the plain background.
      console.warn('The 3D scene could not start:', error);
    }

    return () => {
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, [canvasRef, isMotionReduced]);

  useEffect(() => {
    sceneRef.current?.showShape(shape);
  }, [shape, isMotionReduced]);

  return sceneRef;
}
