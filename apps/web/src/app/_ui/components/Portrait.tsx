'use client';

import { useEffect, useRef } from 'react';

const smileFrame = 6;
const lastFrame = 15;
const frameDuration = 40;

const position = (frame: number) => `${(frame / lastFrame) * 100}% 0%`;

const Portrait = () => {
  const sprite = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const strip = sprite.current;
    const link = strip?.closest('a');
    if (!strip || !link) return;

    const motion = matchMedia(
      '(hover: hover) and (prefers-reduced-motion: no-preference)'
    );
    let animation: Animation | undefined;
    let start = 0;
    let target = 0;

    const cancel = () => {
      if (animation) animation.onfinish = null;
      animation?.cancel();
      animation = undefined;
      start = target = 0;
    };

    const play = (hovered: boolean) => {
      if (!motion.matches) return;

      const progress = animation?.effect?.getComputedTiming().progress ?? 0;
      const current = Math.round(start + (target - start) * progress);
      cancel();
      start = current;
      target = hovered ? smileFrame : current >= 3 ? lastFrame : 0;

      const steps = Math.abs(target - start);
      if (!steps && !hovered) return;

      animation = strip.animate(
        [
          { backgroundPosition: position(start), opacity: 1 },
          { backgroundPosition: position(target), opacity: 1 }
        ],
        {
          duration: steps * frameDuration,
          easing: `steps(${Math.max(1, steps)}, end)`,
          fill: 'forwards'
        }
      );
      if (!hovered) animation.onfinish = cancel;
    };

    const wink = () => play(true);
    const release = () => play(false);
    link.addEventListener('mouseenter', wink);
    link.addEventListener('mouseleave', release);
    motion.addEventListener('change', cancel);

    return () => {
      cancel();
      link.removeEventListener('mouseenter', wink);
      link.removeEventListener('mouseleave', release);
      motion.removeEventListener('change', cancel);
    };
  }, []);

  return (
    <span
      ref={sprite}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-size-[1600%_100%] bg-no-repeat opacity-0 motion-safe:pointer-fine:bg-[url(/images/portrait-smile.webp)]"
    />
  );
};

export default Portrait;
