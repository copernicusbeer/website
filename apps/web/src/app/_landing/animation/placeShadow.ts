import element from './element';

/**
 * Align a shadow with the projected product.
 *
 * @param selector - Shadow layer.
 * @param x - Horizontal centre in pixels.
 * @param y - Vertical centre in pixels.
 * @param width - Projected width.
 * @param height - Projected height.
 * @param opacity - Shadow strength.
 * @returns Nothing.
 */
const placeShadow = (
  selector: string,
  x: number,
  y: number,
  width: number,
  height: number,
  opacity: number
) => {
  const { style } = element(selector);
  style.opacity = String(opacity);
  if (!opacity) return;

  style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%) scale(${width / 200},${height / 32})`;
};

export default placeShadow;
