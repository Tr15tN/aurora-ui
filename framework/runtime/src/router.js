/**
 * Router for handling URL-based navigation and state management
 */

/**
 * Router class for managing application routes
 */
export class Router {
  constructor(routes, defaultRoute = '/') {
    this.routes = routes;
    this.defaultRoute = defaultRoute;
    this.currentRoute = null;
    this.params = {};
    this.query = {};
    
    // Bind methods
    this.navigate = this.navigate.bind(this);
    this.handlePopState = this.handlePopState.bind(this);
    
    // Initialize router
    this.init();
  }

  /**
   * Initialize the router
   */
  init() {
    // Add popstate listener
    window.addEventListener('popstate', this.handlePopState);
    
    // Navigate to current URL or default
    const currentPath = window.location.pathname;
    if (this.routes[currentPath]) {
      this.navigate(currentPath, false);
    } else {
      this.navigate(this.defaultRoute, false);
    }
  }

  /**
   * Navigate to a new route
   * @param {string} path - Route path
   * @param {boolean} updateHistory - Whether to update browser history
   */
  navigate(path, updateHistory = true) {
    const route = this.routes[path];
    
    if (!route) {
      console.warn(`Route not found: ${path}`);
      return false;
    }

    // Update browser history if requested
    if (updateHistory) {
      window.history.pushState({ path }, '', path);
    }

    // Parse query parameters
    this.query = this.parseQuery(window.location.search);
    
    // Parse route parameters
    this.params = this.parseParams(path, route);
    
    // Update current route
    this.currentRoute = path;
    
    // Call route handler
    if (route.handler) {
      route.handler(this.params, this.query);
    }
    
    return true;
  }

  /**
   * Handle browser back/forward navigation
   * @param {PopStateEvent} event - PopState event
   */
  handlePopState(event) {
    const path = event.state?.path || window.location.pathname;
    this.navigate(path, false);
  }

  /**
   * Parse query string into object
   * @param {string} queryString - Query string
   * @returns {Object} Query parameters
   */
  parseQuery(queryString) {
    const params = {};
    const searchParams = new URLSearchParams(queryString);
    
    for (const [key, value] of searchParams) {
      params[key] = value;
    }
    
    return params;
  }

  /**
   * Parse route parameters from path
   * @param {string} path - Current path
   * @param {Object} route - Route configuration
   * @returns {Object} Route parameters
   */
  parseParams(path, route) {
    const params = {};
    
    if (route.params) {
      const pathParts = path.split('/');
      const paramNames = route.params;
      
      paramNames.forEach((paramName, index) => {
        if (pathParts[index + 1]) {
          params[paramName] = pathParts[index + 1];
        }
      });
    }
    
    return params;
  }

  /**
   * Get current route information
   * @returns {Object} Current route info
   */
  getCurrentRoute() {
    return {
      path: this.currentRoute,
      params: this.params,
      query: this.query
    };
  }

  /**
   * Generate URL with parameters
   * @param {string} path - Route path
   * @param {Object} params - Route parameters
   * @param {Object} query - Query parameters
   * @returns {string} Generated URL
   */
  generateUrl(path, params = {}, query = {}) {
    let url = path;
    
    // Replace route parameters
    Object.keys(params).forEach(key => {
      url = url.replace(`:${key}`, params[key]);
    });
    
    // Add query parameters
    if (Object.keys(query).length > 0) {
      const queryString = new URLSearchParams(query).toString();
      url += `?${queryString}`;
    }
    
    return url;
  }

  /**
   * Clean up router
   */
  destroy() {
    window.removeEventListener('popstate', this.handlePopState);
  }
}

/**
 * Create a router instance
 * @param {Object} routes - Route configurations
 * @param {string} defaultRoute - Default route path
 * @returns {Router} Router instance
 */
export function createRouter(routes, defaultRoute = '/') {
  return new Router(routes, defaultRoute);
} 