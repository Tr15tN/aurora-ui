function createEventWrapper(event, handler) {
  const wrapper = {
    ...event,
    // Ensure target is always available for cross-browser compatibility
    get target() {
      return event.target || event.srcElement || event.currentTarget;
    },
    preventDefault() {
      event.preventDefault();
    },
    stopPropagation() {
      event.stopPropagation();
    },
    stopImmediatePropagation() {
      event.stopImmediatePropagation();
    }
  };

  return handler(wrapper);
}

class EventDelegationManager {
  constructor(container) {
    this.container = container;
    this.eventHandlers = new Map();
    this.delegatedListeners = new Map();
  }

  registerHandler(element, eventType, handler) {
    if (!this.eventHandlers.has(element)) {
      this.eventHandlers.set(element, new Map());
    }
    
    const elementHandlers = this.eventHandlers.get(element);
    elementHandlers.set(eventType, handler);
    
    this.setupDelegatedListener(eventType);
  }

  unregisterHandler(element, eventType) {
    const elementHandlers = this.eventHandlers.get(element);
    if (elementHandlers) {
      elementHandlers.delete(eventType);
      
      if (elementHandlers.size === 0) {
        this.eventHandlers.delete(element);
      }
    }
  }

  unregisterElement(element) {
    this.eventHandlers.delete(element);
  }

  setupDelegatedListener(eventType) {
    if (this.delegatedListeners.has(eventType)) {
      return;
    }

    const delegatedHandler = (event) => {
      this.handleDelegatedEvent(event, eventType);
    };

    this.container.addEventListener(eventType, delegatedHandler, true);
    this.delegatedListeners.set(eventType, delegatedHandler);
  }

  handleDelegatedEvent(event, eventType) {
    let target = event.target;
    
    while (target && target !== this.container) {
      const elementHandlers = this.eventHandlers.get(target);
      
      if (elementHandlers && elementHandlers.has(eventType)) {
        const handler = elementHandlers.get(eventType);
        
        createEventWrapper(event, handler);
        
        if (event.defaultPrevented) {
          break;
        }
      }
      
      target = target.parentElement;
    }
  }

  destroy() {
    for (const [eventType, listener] of this.delegatedListeners) {
      this.container.removeEventListener(eventType, listener, true);
    }
    
    this.delegatedListeners.clear();
    this.eventHandlers.clear();
  }
}

export function createEventDelegationManager(container) {
  return new EventDelegationManager(container);
}

let globalEventManager = null;

export function setupGlobalEventDelegation(container) {
  globalEventManager = createEventDelegationManager(container);
  return globalEventManager;
}

export function getGlobalEventManager() {
  return globalEventManager;
}

export function registerGlobalHandler(element, eventType, handler) {
  if (globalEventManager) {
    globalEventManager.registerHandler(element, eventType, handler);
  }
}

export function unregisterGlobalHandler(element, eventType) {
  if (globalEventManager) {
    globalEventManager.unregisterHandler(element, eventType, handler);
  }
}

export function unregisterGlobalElement(element) {
  if (globalEventManager) {
    globalEventManager.unregisterElement(element);
  }
} 