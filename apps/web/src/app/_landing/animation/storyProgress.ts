interface Bounds {
  top: number;
  height: number;
}

/**
 * Use the same scroll position for the fixed text and the bottle. After the
 * last chapter, both move up with the footer.
 */
const storyProgress = (bounds: Bounds[], scroll: number) => {
  const y = Math.max(0, scroll);
  const last = bounds.length - 1;
  const i = Math.max(
    0,
    bounds.findLastIndex((section) => section.top <= y)
  );
  const { top, height } = bounds[i];

  return {
    i,
    phase: Math.min(last, i + Math.max(0, y - top) / height),
    footerOffset: Math.max(0, y - bounds[last].top)
  };
};

export default storyProgress;
