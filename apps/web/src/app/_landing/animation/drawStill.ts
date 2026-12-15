import type BottleFrame from '@/app/_product/types/BottleFrame';

const fallback = '/images/fallback.webp';

const pair = '/images/pair.webp';

const overflowStill = '/images/overflow.webp';

/**
 * Position the product image before WebGL loads or when it is unavailable.
 *
 * @param img - The fallback image.
 * @param frame - Current scene values.
 * @returns Nothing.
 */
const drawStill = (
  img: HTMLImageElement,
  { size, offset, lift, tilt, open, canPose }: BottleFrame
) => {
  if (canPose.height > size * 0.3) {
    if (img.getAttribute('src') !== pair) img.src = pair;

    img.style.height = (size * 940) / 876 + 'px';
    img.style.transform = `translate(-50%,-50%) translate(${offset + size * 0.129}px,${-lift + size * 0.0034}px)`;

    return;
  }

  if (open > 0.48) {
    if (img.getAttribute('src') !== overflowStill) img.src = overflowStill;

    img.style.height = (size * 900) / 750.24 + 'px';
    img.style.transform =
      'translate(-50%,-50%) translate(' +
      offset +
      'px,' +
      (-lift - (size * 44) / 750.24) +
      'px)';

    return;
  }

  if (img.getAttribute('src') !== fallback) img.src = fallback;

  img.style.height = '500px';
  img.style.transform = `translate(-50%,-50%) translate(${offset}px,${-lift}px) rotate(${-tilt}rad) scale(${(size * 1.014) / 500})`;
};

export default drawStill;
