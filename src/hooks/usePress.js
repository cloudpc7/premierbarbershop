import { useSpring } from '@react-spring/web';
import { SPRING } from '../constants/motion.js';

const PRESSED = 0.95;

// Makes something give a little while it is pressed, and spring back. Spread the result on an animated element.
export function usePress() {
  const [style, api] = useSpring(() => ({ scale: 1, config: SPRING.press }));
  const release = () => api.start({ scale: 1 });

  return {
    style,
    onPointerDown: () => api.start({ scale: PRESSED }),
    onPointerUp: release,
    onPointerLeave: release,
    onPointerCancel: release,
  };
}
