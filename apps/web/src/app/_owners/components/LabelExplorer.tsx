'use client';

import { IconArrowLeft, IconArrowRight } from '@tabler/icons-react';
import { animate, cancelFrame, frame, motionValue } from 'motion';
import {
  type ReactNode,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState
} from 'react';

import AgeContext from '@/app/_age/contexts/AgeContext';
import LABEL_CODES from '@/app/_content/data/labelCodes';
import bindBottleDrag from '@/app/_owners/utils/bindBottleDrag';
import type makeBottle from '@/app/_product/graphics/makeBottle';
import labelPosition from '@/app/_product/utils/labelPosition';
import Anchor from '@/app/_ui/components/Anchor';
import IconButton from '@/app/_ui/components/Button/IconButton';
import '@/app/_owners/styles/explorer.css';

const period = 2304 / 269;

interface Props {
  detail: boolean;
  titles: string[];
  children: ReactNode;
  home: string;
  initial: number;
  hint: string;
  left: string;
  right: string;
}

const LabelExplorer = ({
  detail,
  titles,
  children,
  home,
  initial,
  hint,
  left,
  right
}: Props) => {
  const allowed = useContext(AgeContext);
  const container = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<number>();
  const focusTarget = useRef<HTMLAnchorElement | null>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(initial);
  const shown = hover ?? active;
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (detail) return;

    const sync = () => {
      const match = LABEL_CODES.find(
        ({ code }) => location.hash === '#owner-' + code
      );

      if (match) setActive(Number(match.code));
    };

    sync();
    window.addEventListener('hashchange', sync);

    return () => window.removeEventListener('hashchange', sync);
  }, [detail]);

  const view = useRef<(index: number, highlight: number) => void>(() => {});

  useEffect(() => {
    const node = canvas.current;

    if (
      !allowed ||
      !node?.getContext('webgl2', { alpha: true, antialias: true })
    )
      return;

    let disposed = false;

    let cleanup = () => {};
    let draw: ReturnType<typeof makeBottle> | undefined;
    let observer: ResizeObserver | undefined;

    const start = async () => {
      const { default: create } =
        await import('@/app/_product/graphics/makeBottle');

      if (disposed) return;

      const reduced = matchMedia('(prefers-reduced-motion: reduce)');
      let index = initial;
      let highlighted = initial;
      let dragging = false;
      const rotation = motionValue(labelPosition(index).column);
      const outline = motionValue(1);
      const links = node.parentElement!.querySelectorAll('a');

      const paint = () => {
        if (!observer || disposed) return;

        const column = rotation.get();
        const width = node.clientWidth;
        const scale = width * (detail ? 0.307 : 0.257);
        const turn = (-(776 + column * 269) * Math.PI) / 1152;
        draw?.({
          size: scale * 7.65,
          turn,
          tilt: 0,
          lift: scale * 1.73,
          offset: 0,
          open: 0,
          focus: dragging ? 0 : 1,
          frameProgress: outline.get(),
          tile: labelPosition(highlighted).tile,
          night: 0,
          overflow: 0,
          warm: 0.27,
          lightAngle: 0,
          canPose: { x: 0, y: 0, height: 0, angle: 0, tilt: 0 }
        });

        links.forEach((link, i) => {
          const { column: col, row } = labelPosition(i + 1);
          const delta = col - column;
          const angle =
            ((delta - Math.round(delta / period) * period) * 269 * Math.PI) /
            1152;

          link.hidden = Math.abs(angle) > 1.12;

          if (link.hidden) return;

          if (
            link === focusTarget.current &&
            document.activeElement === node.parentElement
          ) {
            focusTarget.current = null;
            link.focus({ preventScroll: true });
          }

          link.style.left = width / 2 + scale * 0.918 * Math.sin(angle) + 'px';
          link.style.top =
            width / 2 +
            scale * ((row - 1.5) * 0.687 - 0.038 + 0.044 * Math.cos(angle)) +
            'px';

          link.style.width = scale * 0.64 * Math.cos(angle) + 'px';
          link.style.height = scale * 0.66 + 'px';
        });
      };

      const refresh = () => frame.render(paint);

      rotation.on('change', refresh);
      outline.on('change', refresh);

      const select = (next: number, highlight: number) => {
        const target = labelPosition(next).column;
        if (dragging || target !== labelPosition(index).column) {
          const start = rotation.get();
          const offset = target - start;
          const end = target - Math.round(offset / period) * period;

          if (reduced.matches) rotation.jump(target);
          else
            animate(rotation, end, {
              duration: 0.16,
              ease: [0.33, 1, 0.68, 1]
            });
        }

        if (dragging || highlight !== highlighted) {
          outline.jump(reduced.matches ? 1 : 0);
          if (!reduced.matches)
            animate(outline, 1, { duration: 0.18, ease: 'linear' });
        }

        highlighted = highlight;
        index = next;
        refresh();
      };

      const finish = () => {
        if (!reduced.matches) return;
        rotation.jump(labelPosition(index).column);
        outline.jump(1);
      };

      reduced.addEventListener('change', finish);

      draw = create(node, () => {
        observer = new ResizeObserver(refresh);
        observer.observe(node);
        refresh();
        setReady(true);
      });

      const unbind = detail
        ? undefined
        : bindBottleDrag({
            element: node.parentElement!,
            position: () => rotation.get(),
            move: (value) => {
              dragging = true;
              rotation.jump(value);
              setHover(undefined);
            },
            release: (value) => {
              const wrapped =
                value -
                Math.floor((value + (period - 5) / 2) / period) * period;

              const nearest = Math.max(0, Math.min(5, Math.round(wrapped)));
              const next = nearest * 4 + labelPosition(index).row + 1;
              select(next, next);
              dragging = false;
              setActive(index);
            }
          });

      view.current = (next, highlight) => {
        if (!dragging) select(next, highlight);
      };

      cleanup = () => {
        view.current = () => {};
        unbind?.();
        reduced.removeEventListener('change', finish);
        rotation.destroy();
        outline.destroy();
        cancelFrame(paint);
      };
    };

    void start().catch(() => setReady(false));

    return () => {
      disposed = true;
      cleanup();
      observer?.disconnect();
      draw?.dispose();
    };
  }, [allowed, initial, detail]);

  useLayoutEffect(() => {
    if (detail) return;

    view.current(active, shown);
    container.current
      ?.querySelectorAll('[data-preview]')
      .forEach((row, i) =>
        row.setAttribute('aria-current', String(i === shown - 1))
      );
  }, [active, shown, ready, detail]);

  const preview = (element: EventTarget) => {
    if (element instanceof Element) {
      const number =
        element.closest<HTMLElement>('[data-preview]')?.dataset.preview;

      if (number) setActive(Number(number));
    }
  };

  const rotate = (delta: number) =>
    setActive((current) => ((current - 1 + delta + 24) % 24) + 1);

  return (
    <div className="explorer grid items-start justify-between compact:flex compact:flex-col compact:gap-8">
      <div
        ref={container}
        className={
          detail
            ? 'explorer-copy self-center compact:contents'
            : 'explorer-copy compact:contents'
        }
        onMouseOver={detail ? undefined : (e) => preview(e.target)}
        onFocus={detail ? undefined : (e) => preview(e.target)}
      >
        {children}
      </div>
      <div
        className="explorer-stage sticky self-start justify-self-center compact:relative compact:self-center"
        data-detail={detail || undefined}
      >
        <div
          className="label-window enter-art relative isolate aspect-square w-full overflow-hidden rounded-full bg-cap"
          data-ready={ready}
          onKeyDown={
            detail
              ? undefined
              : (event) => {
                  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')
                    return;

                  event.preventDefault();
                  const next =
                    ((shown - 1 + (event.key === 'ArrowRight' ? 4 : -4) + 24) %
                      24) +
                    1;

                  setHover(undefined);
                  setActive(next);
                  const links = event.currentTarget.querySelectorAll('a');
                  event.currentTarget.focus();
                  const target = links[next - 1];
                  focusTarget.current = target;
                }
          }
          tabIndex={detail ? undefined : -1}
        >
          <canvas ref={canvas} aria-hidden="true" />
          {!detail &&
            LABEL_CODES.map(({ code }) => (
              <Anchor
                hidden
                key={code}
                href={home + 'qr' + code + '/'}
                aria-label={'QR ' + code + ' · ' + titles[Number(code) - 1]}
                draggable={false}
                onPointerMove={(event) => {
                  if (event.pointerType === 'mouse' && !event.buttons)
                    setHover(Number(code));
                }}
                onPointerLeave={() => setHover(undefined)}
                onFocus={() => setHover(Number(code))}
                onBlur={() => setHover(undefined)}
              />
            ))}
        </div>
        {!detail && (
          <div
            className="label-tools text-center"
            style={{ visibility: ready ? undefined : 'hidden' }}
          >
            <IconButton
              className="absolute size-12 bg-stock text-ink compact:size-11"
              aria-label={left}
              type="button"
              onClick={() => rotate(-4)}
            >
              <IconArrowLeft />
            </IconButton>
            <div>
              <Anchor
                href={home + 'qr' + LABEL_CODES[shown - 1].code + '/'}
                className="inline-flex items-center justify-center gap-2.5 tracking-[-.03em]"
                aria-live="polite"
              >
                <span>#{LABEL_CODES[shown - 1].code}</span> {titles[shown - 1]}{' '}
                <IconArrowRight size={20} aria-hidden="true" />
              </Anchor>
              <small className="block text-[14px] text-ink">{hint}</small>
            </div>
            <IconButton
              className="absolute size-12 bg-stock text-ink compact:size-11"
              aria-label={right}
              type="button"
              onClick={() => rotate(4)}
            >
              <IconArrowRight />
            </IconButton>
          </div>
        )}
      </div>
    </div>
  );
};

export default LabelExplorer;
