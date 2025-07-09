/**
 * Virtual DOM implementation
 * Creates virtual DOM nodes that describe HTML markup
 */

/**
 * Creates a virtual DOM node
 * @param {string|Function} tag - HTML tag name or component function
 * @param {Object} props - Element properties and attributes
 * @param {...any} children - Child nodes
 * @returns {Object} Virtual DOM node
 */
export function h(tag, props = {}, ...children) {
  // Handle component functions
  if (typeof tag === 'function') {
    return tag({ ...props, children });
  }

  // Flatten children array and convert strings to text nodes
  const flatChildren = children.flat().map(child => {
    if (typeof child === 'string' || typeof child === 'number') {
      return createTextNode(child);
    }
    return child;
  });

  // Create virtual DOM node
  const vnode = {
    tag,
    props,
    children: flatChildren,
    el: null, // Reference to real DOM element
    listeners: null // Reference to event listeners
  };

  return vnode;
}

/**
 * Creates a text node
 * @param {string} text - Text content
 * @returns {Object} Virtual text node
 */
export function createTextNode(text) {
  return {
    type: 'text',
    value: String(text),
    el: null
  };
}

/**
 * Creates a fragment node
 * @param {...any} children - Child nodes
 * @returns {Object} Virtual fragment node
 */
export function createFragment(...children) {
  return {
    type: 'fragment',
    children: children.flat(),
    el: null
  };
} 