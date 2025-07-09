/**
 * Application instance and rendering
 */

import { mountDOM, destroyDOM } from './dom.js';
import { createStateManager } from './state.js';

/**
 * Creates an application instance
 * @param {Object} state - Initial state
 * @param {Function} view - View function that generates virtual DOM
 * @param {Object} reducers - Reducer functions
 * @returns {Object} Application instance
 */
export function createApp(state, view, reducers) {
  const stateManager = createStateManager(state, reducers);
  let currentVdom = null;
  let parentElement = null;

  /**
   * Renders the application
   * @param {Element} parent - Parent DOM element
   */
  function render(parent) {
    parentElement = parent;
    
    // Destroy current DOM if it exists
    if (currentVdom) {
      destroyDOM(currentVdom);
    }

    // Generate new virtual DOM from current state
    currentVdom = view(stateManager.getState());

    // Mount new virtual DOM to parent
    mountDOM(currentVdom, parent);
  }

  /**
   * Updates the application (re-renders)
   */
  function update() {
    if (parentElement && currentVdom) {
      // Destroy current DOM
      destroyDOM(currentVdom);

      // Generate new virtual DOM from current state
      currentVdom = view(stateManager.getState());

      // Mount new virtual DOM to parent
      mountDOM(currentVdom, parentElement);
    }
  }

  return {
    /**
     * Mounts the application to a DOM element
     * @param {Element} parent - Parent DOM element
     */
    mount(parent) {
      render(parent);
    },

    /**
     * Unmounts the application
     */
    unmount() {
      if (currentVdom) {
        destroyDOM(currentVdom);
        currentVdom = null;
        parentElement = null;
      }
    },

    /**
     * Dispatches a command and updates the view
     * @param {Object} command - Command object
     */
    dispatch(command) {
      stateManager.dispatch(command);
      update();
    },

    /**
     * Gets current state
     * @returns {Object} Current state
     */
    getState() {
      return stateManager.getState();
    }
  };
}

/**
 * Renders an application to a DOM element
 * @param {Object} app - Application instance
 * @param {Element} parent - Parent DOM element
 */
export function renderApp(app, parent) {
  app.mount(parent);
} 