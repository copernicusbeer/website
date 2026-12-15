import { cancelFrame, frame, scrollInfo, springValue } from 'motion';

/**
 * Sample the native scroll position between touch events. Keep large jumps and
 * the transition to the footer in sync with the browser.
 */
const watchProductScroll = (
  onChange: (position: number) => void,
  smoothUntil: () => number = () => Infinity
) => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const position = springValue(window.scrollY, {
    stiffness: 1600,
    damping: 80,
    restDelta: 0.1,
    restSpeed: 1
  });

  const touch = matchMedia('(pointer: coarse)');
  position.on('change', onChange);
  let target = window.scrollY;
  let activeUntil = 0;

  const samplePosition = () => {
    const current = window.scrollY;
    if (current !== target) {
      target = current;
      if (
        current < smoothUntil() &&
        touch.matches &&
        !reduced.matches &&
        Math.abs(current - position.get()) < innerHeight
      ) {
        position.set(current);
      } else {
        position.jump(current);
      }
    }
    if (performance.now() < activeUntil) frame.read(samplePosition);
  };

  const stopScroll = scrollInfo(() => {
    if (touch.matches && !reduced.matches)
      activeUntil = performance.now() + 200;
    samplePosition();
  });

  return () => {
    stopScroll();
    cancelFrame(samplePosition);
    position.destroy();
  };
};

export default watchProductScroll;
