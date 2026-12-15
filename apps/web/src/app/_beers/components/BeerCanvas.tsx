'use client';

import { cancelFrame, frame, inView, scroll } from 'motion';
import { type ReactNode, useContext, useEffect, useRef, useState } from 'react';

import AgeContext from '@/app/_age/contexts/AgeContext';
import bottleEntrance from '@/app/_product/animation/bottleEntrance';

interface Props {
  beer: 'ipa' | 'zero' | 'special';
  image: string;
  children?: ReactNode;
}

const BeerCanvas = ({ beer, image, children }: Props) => {
  const canvas = useRef<HTMLCanvasElement>(null);

  const [status, setStatus] = useState<'loading' | 'ready' | 'still'>(
    'loading'
  );
  const allowed = useContext(AgeContext);

  useEffect(() => {
    if (!allowed) return;

    const node = canvas.current;

    if (!node) return;

    let disposed = false;

    let clean = () => {};

    const showStill = () => {
      if (!disposed) setStatus('still');
    };

    const start = async () => {
      if (!node.getContext('webgl2', { alpha: true, antialias: true }))
        return showStill();

      const { default: makeBottle } =
        await import('@/app/_product/graphics/makeBottle');

      if (disposed) return;

      const reduced = matchMedia('(prefers-reduced-motion: reduce)');

      let progress = 0.5;
      let artworkReady = false;
      let visible = false;
      let startedAt: number | undefined;
      let width = node.clientWidth;
      let height = node.clientHeight;
      const refresh = () => frame.render(render);

      const draw = makeBottle(
        node,
        () => {
          artworkReady = true;
          refresh();
        },
        beer,
        showStill
      );

      const render = ({ timestamp }: { timestamp: number }) => {
        if (!artworkReady || !visible || !width || !height) return;

        const pair = beer === 'ipa';
        const movement = reduced.matches ? 0 : progress - 0.5;
        const firstFrame = startedAt === undefined;
        startedAt ??= timestamp;
        if (reduced.matches) startedAt = -Infinity;

        const entrance = bottleEntrance((timestamp - startedAt) / 1000);
        const base = pair
          ? Math.min(width * 1.48, height * 0.92)
          : height * 0.96;
        const size = base * entrance.scale;
        const special = beer === 'special';
        const turn = pair ? -0.36 : special ? -0.635 : -0.45;
        const tilt = pair ? 0.055 : special ? -0.155 : 0.155;

        draw({
          viewport: { w: width, h: height },
          size,
          offset: pair ? -size * (0.124 + movement * 0.03) : 0,
          lift: base * entrance.lift * 0.6,
          turn: turn + movement * 0.48 + entrance.turn * 0.62,
          tilt: tilt + movement * (pair ? 0.17 : 0.19) + entrance.tilt,
          canPose: {
            height: pair ? size * 0.516 : 0,
            x: size * (0.132 + movement * 0.1 + 0.055 * entrance.remaining),
            y: size * (-0.225 + movement * 0.18 + entrance.lift * 0.45),
            angle: 0.06 - movement * 0.55 - entrance.turn * 0.65,
            tilt: -0.07 - movement * 0.27 - entrance.tilt
          },
          focus: 0,
          open: 0,
          night: 0,
          overflow: 0,
          warm: 0.29,
          lightAngle: 0,
          tile: [0, 0]
        });
        if (firstFrame) setStatus('ready');
        if (entrance.remaining > 0) refresh();
      };

      const observer = new ResizeObserver(() => {
        width = node.clientWidth;
        height = node.clientHeight;
        refresh();
      });
      observer.observe(node);

      let stopScroll: (() => void) | undefined;
      const stopWatching = inView(node, () => {
        visible = true;
        stopScroll = scroll(
          (value) => {
            progress = value;
            if (!reduced.matches) refresh();
          },
          { target: node, offset: ['start end', 'end start'] }
        );
        refresh();

        return () => {
          visible = false;
          stopScroll?.();
          stopScroll = undefined;
        };
      });

      reduced.addEventListener('change', refresh);

      clean = () => {
        observer.disconnect();
        stopWatching();
        stopScroll?.();
        cancelFrame(render);
        reduced.removeEventListener('change', refresh);

        draw.dispose();
      };
    };

    const stopLoading = inView(
      node,
      () => {
        void start().catch((error: unknown) => {
          console.warn('Using the still image for', beer, error);
          showStill();
        });
      },
      { margin: '300px' }
    );

    return () => {
      stopLoading();
      disposed = true;
      clean();
    };
  }, [allowed, beer]);

  return (
    <>
      {status === 'still' && children}
      <canvas
        role="img"
        aria-label={image}
        ref={canvas}
        data-ready={status === 'ready'}
      />
    </>
  );
};

export default BeerCanvas;
