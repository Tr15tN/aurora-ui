/**
 * DOM operations for mounting and managing virtual DOM
 */

import { registerGlobalHandler, unregisterGlobalElement } from './events.js';

/**
 * Mounts virtual DOM to real DOM
 * @param {Object} vdom - Virtual DOM node
 * @param {Element} parent - Parent DOM element
 */
export function mountDOM(vdom, parent) {
  if (!vdom) return;

  // Handle different node types
  if (vdom.type === 'text') {
    mountTextNode(vdom, parent);
  } else if (vdom.type === 'fragment') {
    mountFragment(vdom, parent);
  } else {
    mountElement(vdom, parent);
  }
}

/**
 * Mounts a text node
 * @param {Object} vdom - Virtual text node
 * @param {Element} parent - Parent DOM element
 */
function mountTextNode(vdom, parent) {
  const textNode = document.createTextNode(vdom.value);
  vdom.el = textNode;
  parent.appendChild(textNode);
}

/**
 * Mounts a fragment node
 * @param {Object} vdom - Virtual fragment node
 * @param {Element} parent - Parent DOM element
 */
function mountFragment(vdom, parent) {
  vdom.el = parent;
  if (vdom.children && Array.isArray(vdom.children)) {
    vdom.children.forEach(child => mountDOM(child, parent));
  }
}

/**
 * Mounts an element node
 * @param {Object} vdom - Virtual element node
 * @param {Element} parent - Parent DOM element
 */
function mountElement(vdom, parent) {
  const { tag, props, children } = vdom;
  
  // Create DOM element
  const element = document.createElement(tag);
  vdom.el = element;

  // Set attributes
  if (props) {
    setAttributes(element, props, vdom);
  }

  // Mount children
  if (children && Array.isArray(children) && children.length > 0) {
    children.forEach(child => {
      if (child) { // Only mount non-null/undefined children
        mountDOM(child, element);
      }
    });
  }

  // Append to parent
  parent.appendChild(element);
}

/**
 * Sets attributes on a DOM element
 * @param {Element} element - DOM element
 * @param {Object} attrs - Attributes object
 * @param {Object} vdom - Virtual DOM node for storing event handlers
 */
export function setAttributes(element, attrs, vdom) {
  // Initialize event handlers storage if not exists
  if (!vdom.eventHandlers) {
    vdom.eventHandlers = new Map();
  }

  for (const [key, value] of Object.entries(attrs)) {
    if (key.startsWith('on')) {
      // Handle event listeners using event delegation
      const eventType = key.slice(2).toLowerCase();
      
      // Store the handler in the virtual DOM for reference
      vdom.eventHandlers.set(eventType, value);
      
      // Register with global event delegation system
      registerGlobalHandler(element, eventType, value);
    } else if (key === 'class') {
      // Handle class attribute
      if (typeof value === 'string') {
        element.className = value;
      } else if (Array.isArray(value)) {
        element.className = value.join(' ');
      }
    } else if (key === 'style') {
      // Handle style attribute
      if (typeof value === 'string') {
        element.style.cssText = value;
      } else if (typeof value === 'object') {
        Object.assign(element.style, value);
      }
    } else {
      // Handle other attributes
      element.setAttribute(key, value);
    }
  }
}

/**
 * Destroys virtual DOM and cleans up
 * @param {Object} vdom - Virtual DOM node
 */
export function destroyDOM(vdom) {
  if (!vdom) return;

  if (vdom.type === 'text') {
    destroyTextNode(vdom);
  } else if (vdom.type === 'fragment') {
    destroyFragment(vdom);
  } else {
    destroyElement(vdom);
  }
}

/**
 * Destroys a text node
 * @param {Object} vdom - Virtual text node
 */
function destroyTextNode(vdom) {
  if (vdom.el) {
    vdom.el.remove();
    vdom.el = null;
  }
}

/**
 * Destroys a fragment node
 * @param {Object} vdom - Virtual fragment node
 */
function destroyFragment(vdom) {
  if (vdom.children && Array.isArray(vdom.children)) {
    vdom.children.forEach(child => destroyDOM(child));
  }
  vdom.el = null;
}

/**
 * Destroys an element node
 * @param {Object} vdom - Virtual element node
 */
function destroyElement(vdom) {
  if (vdom.el) {
    // Unregister event handlers from global event delegation
    if (vdom.eventHandlers && vdom.eventHandlers.size > 0) {
      unregisterGlobalElement(vdom.el);
    }

    // Destroy children
    if (vdom.children && Array.isArray(vdom.children)) {
      vdom.children.forEach(child => destroyDOM(child));
    }

    // Remove element
    vdom.el.remove();
    vdom.el = null;
    vdom.eventHandlers = null;
  }
} 