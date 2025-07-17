// Main entry point for the frontend framework
console.log('This will soon be a frontend framework!');

// Core framework exports
export { h } from './virtual-dom.js';
export { mountDOM, destroyDOM } from './dom.js';
export { createApp } from './app.js';
export { createStateManager } from './state.js';

// Event delegation system
export { 
  createEventDelegationManager, 
  setupGlobalEventDelegation, 
  getGlobalEventManager,
  registerGlobalHandler,
  unregisterGlobalHandler,
  unregisterGlobalElement
} from './events.js';

// Routing system
export { Router, createRouter } from './router.js';

// HTTP client
export { HttpClient, HttpError, createHttpClient, http } from './http.js';

// Performance utilities
export { 
  LazyRenderer, 
  createLazyRenderer, 
  debounce, 
  throttle, 
  memoize, 
  BatchUpdater, 
  batchUpdater 
} from './performance.js'; 