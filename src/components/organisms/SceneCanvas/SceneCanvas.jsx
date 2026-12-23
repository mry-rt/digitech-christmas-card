import { useRef } from 'react';
import { useChristmasScene } from '../../../hooks/useChristmasScene';
import { useDragAndTap } from '../../../hooks/useDragAndTap';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import styles from './SceneCanvas.module.css';

const RADIANS_PER_PIXEL = 0.008;

export default function SceneCanvas({ shape }) {
  const canvasRef = useRef(null);
  const isMotionReduced = useReducedMotion();
  const sceneRef = useChristmasScene(canvasRef, { shape, isMotionReduced });
  const pointerHandlers = useDragAndTap({
    onDrag: (pixels) => sceneRef.current?.turn(pixels * RADIANS_PER_PIXEL),
    onTap: () => sceneRef.current?.burst(),
  });

  return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" {...pointerHandlers} />;
}
