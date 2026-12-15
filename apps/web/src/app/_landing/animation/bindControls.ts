import { springValue } from 'motion';

import element from './element';

/**
 * Bind navigation and product controls for the lifetime of the story.
 *
 * @param signal - Abort when the client component unmounts.
 * @param refresh - Schedule the next render.
 * @returns Current control values for the animation.
 */
const bindControls = (signal: AbortSignal, refresh: () => void) => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const spring = {
    stiffness: 900,
    damping: 60,
    restDelta: 0.0008,
    restSpeed: 0.01
  };
  const rotation = springValue<number>(0, spring);
  const light = springValue<number>(0, spring);
  let target = 0;

  rotation.on('change', refresh);
  light.on('change', refresh);

  const aim = (angle: number) => {
    if (angle === target) return;

    target = angle;
    if (reduced.matches) rotation.jump(angle);
    else rotation.set(angle);
  };

  const state = { width: 100, rotation, light, aim };

  document.addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerType === 'mouse' && !reduced.matches)
        light.set((event.clientX / innerWidth - 0.5) * 0.11);
    },
    { signal }
  );

  reduced.addEventListener(
    'change',
    () => {
      rotation.jump(target);
      light.jump(0);
    },
    { signal }
  );

  signal.addEventListener(
    'abort',
    () => {
      rotation.destroy();
      light.destroy();
    },
    { once: true }
  );

  const spin = element('#spin');
  let held: { start: number; angle: number } | undefined;

  spin.addEventListener(
    'pointerdown',
    (e) => {
      if (e.button !== 0) return;

      held = { start: e.clientX, angle: rotation.get() };
      spin.setPointerCapture(e.pointerId);
    },
    { signal }
  );

  spin.addEventListener(
    'pointermove',
    (e) => {
      if (!held) return;

      aim(held.angle + ((e.clientX - held.start) * Math.PI) / state.width);
    },
    { signal }
  );

  spin.addEventListener(
    'lostpointercapture',
    () => {
      held = undefined;
    },
    { signal }
  );

  spin.addEventListener(
    'keydown',
    (event) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key))
        return;

      event.preventDefault();
      aim(
        event.key === 'Home'
          ? 0
          : event.key === 'End'
            ? Math.PI
            : target + ((event.key === 'ArrowLeft' ? -1 : 1) * Math.PI) / 6
      );
    },
    { signal }
  );

  return state;
};

export default bindControls;
