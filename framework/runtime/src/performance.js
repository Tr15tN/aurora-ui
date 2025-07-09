/**
 * Performance improvements for the framework
 */

/**
 * Lazy renderer for large lists
 */
export class LazyRenderer {
  constructor(container, items, renderItem, options = {}) {
    this.container = container;
    this.items = items;
    this.renderItem = renderItem;
    this.options = {
      itemHeight: options.itemHeight || 50,
      visibleItems: options.visibleItems || 10,
      buffer: options.buffer || 5,
      ...options
    };
    
    this.scrollTop = 0;
    this.visibleRange = { start: 0, end: 0 };
    this.renderedItems = new Map();
    
    this.init();
  }

  /**
   * Initialize lazy renderer
   */
  init() {
    // Create scroll container
    this.scrollContainer = document.createElement('div');
    this.scrollContainer.style.cssText = `
      height: ${this.options.itemHeight * this.items.length}px;
      position: relative;
      overflow: hidden;
    `;
    
    // Create viewport
    this.viewport = document.createElement('div');
    this.viewport.style.cssText = `
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: ${this.options.itemHeight * this.options.visibleItems}px;
      overflow: auto;
    `;
    
    // Create content container
    this.contentContainer = document.createElement('div');
    this.contentContainer.style.cssText = `
      position: relative;
      height: 100%;
    `;
    
    // Setup structure
    this.viewport.appendChild(this.contentContainer);
    this.scrollContainer.appendChild(this.viewport);
    this.container.appendChild(this.scrollContainer);
    
    // Add scroll listener
    this.viewport.addEventListener('scroll', this.handleScroll.bind(this));
    
    // Initial render
    this.updateVisibleRange();
    this.render();
  }

  /**
   * Handle scroll events
   */
  handleScroll() {
    this.scrollTop = this.viewport.scrollTop;
    this.updateVisibleRange();
    this.render();
  }

  /**
   * Update visible range based on scroll position
   */
  updateVisibleRange() {
    const start = Math.floor(this.scrollTop / this.options.itemHeight);
    const end = Math.min(
      start + this.options.visibleItems + this.options.buffer,
      this.items.length
    );
    
    this.visibleRange = {
      start: Math.max(0, start - this.options.buffer),
      end
    };
  }

  /**
   * Render visible items
   */
  render() {
    // Clear container
    this.contentContainer.innerHTML = '';
    
    // Render visible items
    for (let i = this.visibleRange.start; i < this.visibleRange.end; i++) {
      const item = this.items[i];
      if (item) {
        const element = this.renderItem(item, i);
        if (element) {
          element.style.position = 'absolute';
          element.style.top = `${i * this.options.itemHeight}px`;
          element.style.left = '0';
          element.style.right = '0';
          element.style.height = `${this.options.itemHeight}px`;
          this.contentContainer.appendChild(element);
        }
      }
    }
  }

  /**
   * Update items and re-render
   * @param {Array} newItems - New items array
   */
  updateItems(newItems) {
    this.items = newItems;
    this.scrollContainer.style.height = `${this.options.itemHeight * this.items.length}px`;
    this.updateVisibleRange();
    this.render();
  }

  /**
   * Destroy lazy renderer
   */
  destroy() {
    this.viewport.removeEventListener('scroll', this.handleScroll);
    this.container.removeChild(this.scrollContainer);
  }
}

/**
 * Debounce function for performance optimization
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
export function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Throttle function for performance optimization
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time limit in milliseconds
 * @returns {Function} Throttled function
 */
export function throttle(func, limit) {
  let inThrottle;
  return function executedFunction(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

/**
 * Memoization for expensive computations
 * @param {Function} fn - Function to memoize
 * @returns {Function} Memoized function
 */
export function memoize(fn) {
  const cache = new Map();
  return function memoizedFunction(...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) {
      return cache.get(key);
    }
    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  };
}

/**
 * Batch DOM updates for better performance
 */
export class BatchUpdater {
  constructor() {
    this.updates = [];
    this.scheduled = false;
  }

  /**
   * Schedule an update
   * @param {Function} updateFn - Update function
   */
  schedule(updateFn) {
    this.updates.push(updateFn);
    
    if (!this.scheduled) {
      this.scheduled = true;
      requestAnimationFrame(() => this.flush());
    }
  }

  /**
   * Flush all scheduled updates
   */
  flush() {
    const updates = this.updates.slice();
    this.updates = [];
    this.scheduled = false;
    
    updates.forEach(update => update());
  }
}

/**
 * Global batch updater instance
 */
export const batchUpdater = new BatchUpdater();

/**
 * Create a lazy renderer for large lists
 * @param {Element} container - Container element
 * @param {Array} items - Items to render
 * @param {Function} renderItem - Function to render each item
 * @param {Object} options - Renderer options
 * @returns {LazyRenderer} Lazy renderer instance
 */
export function createLazyRenderer(container, items, renderItem, options = {}) {
  return new LazyRenderer(container, items, renderItem, options);
} 