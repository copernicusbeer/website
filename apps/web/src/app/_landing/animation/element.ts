/**
 * Require a node from the static story markup.
 *
 * @param selector - Selector in the landing page.
 * @returns The matching node.
 */
const element = <T extends Element = HTMLElement>(selector: string) => {
  const node = document.querySelector<T>(selector);

  if (!node) throw new Error('Missing story element ' + selector);

  return node;
};

export default element;
