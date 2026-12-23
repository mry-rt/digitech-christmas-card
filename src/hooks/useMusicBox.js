import { useEffect, useState } from 'react';
import { startMusicBox } from '../audio/musicBox';

export function useMusicBox() {
  const [isMusicOn, setIsMusicOn] = useState(false);

  useEffect(() => (isMusicOn ? startMusicBox() : undefined), [isMusicOn]);

  return {
    isMusicOn,
    startMusic: () => setIsMusicOn(true),
    toggleMusic: () => setIsMusicOn((isOn) => !isOn),
  };
}
