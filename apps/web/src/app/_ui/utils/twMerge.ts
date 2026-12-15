import { extendTailwindMerge } from 'tailwind-merge';

/**
 * Merge utilities without treating custom text sizes as colors.
 *
 * @param classLists - The base styles and overrides in priority order.
 * @returns The merged class name.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ['caption', 'story', 'copy', 'lead', 'subhead', 'heading', 'page'],
      spacing: ['gutter', 'section', 'editorial']
    }
  }
});

export default twMerge;
