interface Options {
  element: HTMLElement;
  position: () => number;
  move: (column: number) => void;
  release: (column: number) => void;
}

/**
 * Capture horizontal drags only after the pointer has moved beyond a tap.
 *
 * @param options - The bottle surface and its rotation controls.
 * @returns A function that removes the listeners.
 */
const bindBottleDrag = ({ element, position, move, release }: Options) => {
  const controller = new AbortController();
  const { signal } = controller;
  let held: { id: number; x: number; column: number } | undefined;
  let dragging = false;
  let suppressClick = false;

  element.addEventListener(
    'pointerdown',
    (event) => {
      if (!event.isPrimary || event.button !== 0) return;

      suppressClick = false;
      held = { id: event.pointerId, x: event.clientX, column: position() };
    },
    { signal }
  );

  element.addEventListener('dragstart', (e) => e.preventDefault(), { signal });

  window.addEventListener(
    'pointermove',
    (event) => {
      if (!held || event.pointerId !== held.id) return;

      const delta = event.clientX - held.x;

      if (!dragging) {
        if (Math.abs(delta) < 6) return;

        dragging = true;
        element.setPointerCapture(event.pointerId);
        element.dataset.dragging = 'true';
      }

      move(held.column - delta / (element.clientWidth * 0.17));
    },
    { signal }
  );

  const finish = (event: PointerEvent) => {
    if (event.type === 'lostpointercapture' && event.target !== element) return;

    if (!held || held.id !== event.pointerId) return;

    held = undefined;

    if (!dragging) return;

    dragging = false;
    suppressClick = true;
    delete element.dataset.dragging;
    release(position());
  };

  window.addEventListener('pointerup', finish, { signal });
  window.addEventListener('pointercancel', finish, { signal });
  element.addEventListener('lostpointercapture', finish, { signal });

  element.addEventListener(
    'click',
    (event) => {
      if (suppressClick && event.detail > 0) event.preventDefault();

      suppressClick = false;
    },
    { signal, capture: true }
  );

  return () => controller.abort();
};

export default bindBottleDrag;
