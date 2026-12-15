import bottleEntrance from '@/app/_product/animation/bottleEntrance';

import element from './element';

const clamp = (x: number) => Math.max(0, Math.min(1, x));

const ease = (x: number) => 1 - (1 - clamp(x)) ** 3;

/**
 * Set up the title reveal and orbit.
 *
 * @returns Frame callbacks for the first scene.
 */
const entrance = () => {
  const heading = element('h1');
  const name = heading.textContent ?? '';
  heading.setAttribute('aria-label', name);

  const letters = [...name].map((c) => {
    const span = document.createElement('span');
    span.textContent = c;
    span.setAttribute('aria-hidden', 'true');

    return span;
  });

  heading.replaceChildren(...letters);
  const paths = document.querySelectorAll<HTMLElement | SVGElement>(
    '.track path'
  );

  const details = document.querySelectorAll<HTMLElement | SVGElement>(
    'header,.intro,.down'
  );

  const planet = element('#planet');
  const rear = element('.track.rear');
  const near = element('.track.near');
  let start: number | undefined,
    done = false,
    planetOpacity = 0,
    angle = 0;

  const animate = (
    time: number,
    dt: number,
    phase: number,
    reduce: boolean
  ) => {
    if (start === undefined) start = time;

    const idle = reduce ? 0 : 1 - clamp(phase / 0.37);

    if (phase > 0.02 || reduce) start = -10000;

    const sec = (time - start) / 1000;

    if (!done) {
      letters.forEach((span, i) => {
        const t = ease((sec - 0.05 - i * 0.019) / 0.71);
        span.style.transform = 'translateY(' + (1 - t) * 30 + '%)';
        span.style.opacity = String(t);
      });

      details.forEach((el, i) => {
        const t = ease((sec - i * 0.12) / 0.76);
        el.style.opacity = String(t);
        el.style.removeProperty('translate');

        if (t < 1)
          el.style.translate = '0 ' + (1 - t) * (i === 0 ? -6 : 9) + 'px';
      });

      paths.forEach((path, i) => {
        path.setAttribute('pathLength', '1');
        path.style.strokeDasharray = '1';
        path.style.strokeDashoffset = String(
          1 - ease((sec - 0.14 - i * 0.09) / 1.14)
        );
      });

      planetOpacity = ease((sec - 0.84) / 0.3);
      if (sec > 1.65) done = true;
    }

    if (idle > 0) angle += dt;

    const arrive = bottleEntrance(sec);
    const bob = idle * Math.sin(angle * 0.79);
    const sweep = idle * Math.sin(angle * 0.55);

    return { arrive, idle, angle, bob, sweep, fade: ease((sec - 0.1) / 0.4) };
  };

  const orbit = (theta: number, scale: number, fade: number) => {
    const front = Math.sin(theta) >= 0;
    const layer = front ? near : rear;

    if (planet.parentNode !== layer) layer.append(planet);

    const radius = Math.max(9, 6000 / scale) * (1 + 0.19 * Math.sin(theta));
    planet.setAttribute(
      'transform',
      `translate(${430 * Math.cos(theta)} ${124 * Math.sin(theta)}) scale(${radius / 10})`
    );
    planet.style.opacity = String(fade * planetOpacity);
  };

  return { animate, orbit };
};

export default entrance;
