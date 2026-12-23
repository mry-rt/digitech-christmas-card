import { useRef } from 'react';

const TAP_MAX_PIXELS = 6;

/** Pointer handlers that tell a drag from a tap, for both mouse and touch. */
export function useDragAndTap({ onDrag, onTap }) {
  const gestureRef = useRef(null);

  return {
    onPointerDown: (event) => {
      event.currentTarget.setPointerCapture(event.pointerId);
      gestureRef.current = { lastX: event.clientX, distance: 0 };
    },
    onPointerMove: (event) => {
      const gesture = gestureRef.current;
      if (!gesture) return;
      const movement = event.clientX - gesture.lastX;
      gesture.lastX = event.clientX;
      gesture.distance += Math.abs(movement);
      onDrag(movement);
    },
    onPointerUp: () => {
      if (gestureRef.current?.distance < TAP_MAX_PIXELS) onTap();
      gestureRef.current = null;
    },
    onPointerCancel: () => {
      gestureRef.current = null;
    },
  };
}
