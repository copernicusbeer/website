import { cancelFrame, frame } from 'motion';

import chapters from '@/app/_landing/data/chapters';
import watchProductScroll from '@/app/_product/animation/watchProductScroll';
import type makeBottle from '@/app/_product/graphics/makeBottle';
import labelPosition from '@/app/_product/utils/labelPosition';

import bindControls from './bindControls';
import drawStill from './drawStill';
import element from './element';
import entrance from './entrance';
import getFrames from './getFrames';
import placeShadow from './placeShadow';
import smooth from './smooth';
import storyProgress from './storyProgress';

/**
 * Start one scroll controller and load the 3D renderer on the client.
 *
 * @returns Cleanup for the React effect.
 */
const mountStory = () => {
  const ipa = chapters.indexOf('ipa') + 1;
  const label = chapters.indexOf('label') + 1;
  const collective = chapters.indexOf('collective') + 1;
  const story = chapters.indexOf('story') + 1;
  const manifest = chapters.indexOf('manifest') + 1;
  const finale = chapters.length + 1;
  const controller = new AbortController();
  const { signal } = controller;
  let position = window.scrollY;

  const refresh = () => {
    if (!signal.aborted) frame.render(update);
  };

  const controls = bindControls(signal, refresh);

  const night = element('#night');
  for (let i = 0; i < 340; i++) {
    const star = document.createElement('i');
    const size = Math.random() * 2.2;
    star.style.cssText = `top:${Math.random() * 100}%;left:${Math.random() * 100}%;width:${size}px;height:${size}px;opacity:${Math.random() * 0.8}`;
    night.append(star);
  }

  const { tile } = labelPosition(5);
  const tracks = document.querySelectorAll<SVGElement>('.track');
  const sections = [
    ...document.querySelectorAll<HTMLElement>('main > section')
  ];
  const layers = sections.map((section) =>
    element('#' + section.id + ' > .story-frame')
  );
  const sky = element('#sky');
  const brew = element('#brew');
  const drink = element('#drink article');
  const orbit = element<SVGSVGElement>('#manifest-orbit');
  const eclipse = element('#eclipse');

  const stage = element('.product-stage');
  const canvas = element<HTMLCanvasElement>('.product-stage canvas');
  const still = new Image();
  still.alt = '';
  still.style.cssText =
    'position:absolute;left:50%;top:50%;pointer-events:none;z-index:2';

  canvas.after(still);
  document.body.classList.add('static');
  let draw: ReturnType<typeof makeBottle> | undefined;
  let artworkReady = false;

  const initialize = async () => {
    try {
      if (
        !canvas.getContext('webgl2', {
          alpha: true,
          antialias: true
        })
      )
        return;

      const { default: makeBottle } =
        await import('@/app/_product/graphics/makeBottle');

      if (signal.aborted) return;

      draw = makeBottle(canvas, () => {
        artworkReady = true;
        refresh();
      });
    } catch (error) {
      console.warn('Using product stills because WebGL is unavailable.', error);
    }
  };

  void initialize();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = matchMedia('(max-aspect-ratio:1/1),(max-width:760px)');
  const spin = element('#spin');

  const measure = () => {
    const w = canvas.clientWidth;
    const h = stage.clientHeight;
    const m = narrow.matches && !(h <= 520 && w > h);
    const bounds = sections.map((section) => ({
      top: section.offsetTop,
      height: section.offsetHeight
    }));
    const frames = getFrames({
      w,
      h,
      m,
      sections,
      qrAngle: -((46 + tile[0]) * Math.PI) / 1152
    });

    return {
      viewport: { w, h, m },
      canvasHeight: canvas.clientHeight,
      bounds,
      frames
    };
  };

  let layout: ReturnType<typeof measure> | undefined;
  const invalidate = () => {
    layout = undefined;
    refresh();
  };

  const observer = new ResizeObserver(invalidate);
  observer.observe(stage);
  observer.observe(canvas);
  for (const section of sections) {
    observer.observe(section);
    const article = section.querySelector('article');
    if (article) observer.observe(article);
  }

  const hero = entrance();
  let previousOffset = 0;
  let pop = 0,
    lastTick = 0;

  const update = ({ timestamp: now }: { timestamp: number }) => {
    const dt = Math.min(0.05, Math.max(0, (now - lastTick) / 1000));
    lastTick = now;
    layout ??= measure();
    const { viewport, bounds, frames } = layout;
    const { w, h, m } = viewport;
    const { i, phase, footerOffset } = storyProgress(bounds, position);

    const movingFooter = footerOffset !== previousOffset;
    previousOffset = footerOffset;

    document.body.classList.toggle('at-home', phase < 0.035);
    const {
      arrive,
      idle,
      angle: clock,
      bob,
      sweep,
      fade
    } = hero.animate(now, dt, phase, reduced.matches);

    if (idle > 0 && !document.hidden) refresh();

    layers.forEach((layer, j) => {
      const distance = phase - j;
      const alpha = 1 - smooth((Math.abs(distance) - 0.18) / 0.32);
      if (!alpha && layer.style.opacity === '0') return;

      layer.style.opacity = String(alpha);
      layer.style.pointerEvents = alpha > 0.2 ? 'auto' : 'none';
      if (j === layers.length - 1) return;

      const shift = reduced.matches ? 0 : -distance * bounds[j].height * 0.16;
      layer.style.transform = `translate3d(0,${shift}px,0)`;
    });

    const motion = reduced.matches ? Math.round(phase) : phase;
    const brewery = 1 - smooth((Math.abs(motion - collective) - 0.25) / 0.4);
    const dark = 1 - smooth((Math.abs(motion - story) - 0.25) / 0.4);
    const manifesto = 1 - smooth((Math.abs(motion - manifest) - 0.26) / 0.45);
    const nightIn = smooth((motion - story + 0.76) / 0.52);
    night.style.opacity = String(
      nightIn * (1 - smooth((motion - manifest - 0.26) / 0.45))
    );

    if (manifesto)
      orbit.style.rotate = reduced.matches
        ? '0deg'
        : `${(motion - manifest) * 55}deg`;
    document.body.classList.toggle(
      'dark',
      motion >= story - 0.5 && motion < manifest + 0.5
    );
    const scene = (n: number) =>
      1 - smooth((Math.abs(motion - n) - 0.15) / 0.75);

    const end = scene(finale);
    const focus = scene(label);
    const a = frames[i],
      b = frames[Math.min(i + 1, frames.length - 1)];

    const t = reduced.matches
      ? Math.round(phase - i)
      : smooth((phase - i - 0.105) / (i === manifest ? 0.67 : 0.79));

    const arc = i === story || i === manifest ? 0 : Math.sin(t * Math.PI);
    const storyScale =
      i === story ? 1 - smooth((motion - story - 0.1) / 0.56) : 1;
    const [x, y, base, pose, turn] = a.map((v, k) => v + (b[k] - v) * t);
    const labelWeight = i === label - 1 ? t : i === label ? 1 - t : 0;
    const labelTurn = reduced.matches
      ? 0
      : labelWeight * (motion - label) * 0.35;
    const tilt = pose + arrive.tilt + 0.008 * sweep;
    const drift = base * (0.005 * bob + arrive.lift);
    const fullSize = base * (arrive.scale + 0.026 * arc);
    const size = fullSize * storyScale,
      lift = y * h + drift + arc * h * (i === 0 ? -0.008 : 0.019),
      offset = x * w;

    const cx = w / 2 + offset,
      cy = h / 2 - lift;

    if (artworkReady && still.isConnected) {
      still.remove();
      document.body.classList.remove('static');
    }

    const canSpin =
      (phase < 0.38 || Math.abs(phase - story) < 0.38) &&
      arc < 0.32 &&
      !document.body.classList.contains('static');

    spin.hidden = !canSpin;

    if (!canSpin) controls.aim(0);

    const rotation = controls.rotation.get();
    const light = controls.light.get();
    spin.style.transform = `translate3d(${cx}px,${cy}px,0) translate(-50%,-50%) rotate(${-tilt}rad) scale(${size / 400})`;
    controls.width = size * 0.241;
    spin.setAttribute(
      'aria-valuenow',
      String(
        Math.round((((((rotation * 180) / Math.PI) % 360) + 540) % 360) - 180)
      )
    );

    const trigger = phase >= finale - 0.21;
    const duration = 16;

    if (reduced.matches) pop = trigger ? 4 : 0;
    else if (!trigger)
      pop = Math.min(pop, duration * smooth((phase - finale + 0.38) / 0.17));
    else if (pop < duration) {
      if (!movingFooter || pop < 1) pop = Math.min(duration, pop + dt);
      refresh();
    }

    const open = Math.min(1, pop / 0.84);
    const overflow = Math.max(0, pop - 0.15);
    const orbitSize = Math.min(
      fullSize * (m ? 1.06 : 1.142) + scene(0) * w * 0.27,
      Math.min(cx, w - cx) * 2.16
    );

    const scale = orbitSize * storyScale;
    const angle = -0.115 + 0.012 * sweep + 0.36 * Math.sin(motion * 1.86);
    const orbitY =
      cy -
      (0.056 - 0.076 * scene(0)) * size -
      (0.124 * scale) / Math.cos(angle);

    const serve = smooth((open - 0.15) / 0.84);
    const showcase = scene(ipa);
    const canPhase = motion - ipa;
    const canAmount = 1 - smooth((Math.abs(canPhase) - 0.15) / 0.41);
    const beerSize = frames[ipa][2];
    const canX =
      frames[ipa][0] * w + beerSize * (0.234 + 0.22 * (1 - canAmount));
    const canY =
      frames[ipa][1] * h - beerSize * (0.249 + 0.15 * (1 - canAmount));
    const canHeight = beerSize * 0.516 * canAmount;
    document.body.classList.toggle('showcase', showcase > 0.5);
    placeShadow(
      '#can-shadow',
      w / 2 + canX,
      h / 2 - canY + canHeight * 0.533,
      canHeight * 0.76,
      canHeight * 0.061,
      canAmount
    );

    const visibility =
      (1 - manifesto) *
      (1 - showcase) *
      (1 - focus) *
      (1 - serve) *
      (1 - brewery);

    const bottleOpacity =
      motion >= collective && motion <= manifest
        ? 0
        : fade *
          (1 - smooth(manifesto * 1.5)) *
          (1 - smooth((brewery - 0.38) / 0.52));

    const product = artworkReady ? canvas : still;
    product.style.opacity = String(bottleOpacity);
    brew.style.cssText = 'height:' + h + 'px;opacity:' + brewery;
    sky.style.setProperty('--brew', String(brewery));
    document.body.classList.toggle('zoom', focus > 0.18);
    drink.style.opacity = String(smooth((serve - 0.4) / 0.55));

    drink.inert = serve < 0.6;
    document.body.style.setProperty('--serve', String(serve));
    placeShadow(
      '#table',
      cx,
      cy + size * 0.496,
      size * 0.345,
      size * 0.036,
      end
    );

    const orbitOpacity = Math.max(1 - smooth((motion - 0.22) / 0.4), dark);
    for (const track of tracks) {
      if (!orbitOpacity && track.style.opacity === '0') continue;
      track.style.transform = `translate3d(${cx}px,${orbitY}px,0) translate(-50%,-50%) rotate(${angle}rad) scale(${scale / 500})`;
      track.style.opacity = String(orbitOpacity);
    }

    const theta = (m ? 2.36 : 2.94) - motion * 0.49 - clock * 0.096;
    if (orbitOpacity) hero.orbit(theta, orbitSize, fade);
    placeShadow(
      '#shadow',
      cx + Math.sin(tilt) * size * 0.42,
      cy + drift + base * storyScale * (0.54 - 0.047 * end - 0.045 * showcase),
      size * (0.46 - 0.11 * end - 0.098 * showcase + bob * 0.012),
      size * (0.06 - 0.031 * end - 0.026 * showcase),
      (visibility + showcase * 1.68) *
        (0.58 + 0.42 * end - 0.04 * bob) *
        (1 - arc) *
        fade
    );

    eclipse.style.transform = `translate3d(${cx}px,${cy}px,0) translate(-50%,-50%) scale(${(size * 0.606) / 500})`;
    eclipse.style.opacity = String(dark);

    placeShadow(
      '#capShadow',
      cx - size * 0.225,
      cy + size * 0.507,
      size * 0.158,
      size * 0.024,
      smooth((open - 0.68) / 0.17)
    );

    document.body.classList.add('ready');
    if (movingFooter && pop >= 1 && !reduced.matches) return;
    if (!bottleOpacity) return;

    const render = artworkReady && draw ? draw : drawStill.bind(null, still);
    render({
      viewport: { ...viewport, h: layout.canvasHeight },
      canPose: {
        x: canX,
        y: canY,
        height: canHeight,
        angle: canPhase * 3.2 + 0.07,
        tilt: canPhase * 0.27
      },
      offset,
      lift,
      size,
      tilt,
      turn:
        turn +
        labelTurn +
        rotation +
        arrive.turn +
        0.036 * idle * Math.sin(clock * 0.49),
      open,
      night: dark,
      focus: smooth((focus - 0.72) / 0.28),
      tile,
      overflow,
      warm: Math.max(brewery, serve * 0.45, showcase * 0.29),
      lightAngle: light + 0.015 * bob + 0.059 * Math.sin(motion * 5)
    });
  };

  const stopScroll = watchProductScroll(
    (current) => {
      position = current;
      refresh();
    },
    () => layout?.bounds.at(-1)?.top ?? Infinity
  );

  narrow.addEventListener('change', invalidate, { signal });

  document.addEventListener(
    'focusin',
    (event) => {
      if (!(event.target instanceof Element)) return;

      const section = event.target.closest('section');

      if (
        section &&
        Number(layers[sections.indexOf(section)]?.style.opacity) < 0.5
      )
        scrollTo({ top: section.offsetTop, behavior: 'instant' });
    },
    { signal }
  );

  void document.fonts.ready.then(invalidate);
  document.addEventListener('visibilitychange', refresh, { signal });
  reduced.addEventListener('change', refresh, { signal });
  refresh();

  return () => {
    controller.abort();
    observer.disconnect();
    stopScroll();
    cancelFrame(update);
    draw?.dispose();
    still.remove();
    night.replaceChildren();
    document.body.classList.remove(
      'ready',
      'static',
      'at-home',
      'dark',
      'zoom',
      'showcase'
    );

    document.body.style.removeProperty('--serve');
    sky.style.removeProperty('--brew');
    for (const layer of layers) {
      layer.style.removeProperty('opacity');
      layer.style.removeProperty('pointer-events');
      layer.style.removeProperty('transform');
    }
  };
};

export default mountStory;
