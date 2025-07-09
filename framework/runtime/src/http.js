/**
 * HTTP client for making requests to remote sources
 */

/**
 * HTTP client class
 */
export class HttpClient {
  constructor(baseURL = '', defaultHeaders = {}) {
    this.baseURL = baseURL;
    this.defaultHeaders = {
      'Content-Type': 'application/json',
      ...defaultHeaders
    };
  }

  /**
   * Make an HTTP request
   * @param {string} url - Request URL
   * @param {Object} options - Request options
   * @returns {Promise} Response promise
   */
  async request(url, options = {}) {
    const fullUrl = this.baseURL + url;
    const headers = { ...this.defaultHeaders, ...options.headers };
    
    const config = {
      method: options.method || 'GET',
      headers,
      ...options
    };

    // Handle request body
    if (options.body && typeof options.body === 'object') {
      config.body = JSON.stringify(options.body);
    }

    try {
      const response = await fetch(fullUrl, config);
      
      // Handle HTTP errors
      if (!response.ok) {
        throw new HttpError(response.status, response.statusText, await response.text());
      }

      // Parse response based on content type
      const contentType = response.headers.get('content-type');
      let data;
      
      if (contentType && contentType.includes('application/json')) {
        data = await response.json();
      } else {
        data = await response.text();
      }

      return {
        data,
        status: response.status,
        statusText: response.statusText,
        headers: response.headers,
        url: response.url
      };
    } catch (error) {
      if (error instanceof HttpError) {
        throw error;
      }
      throw new HttpError(0, 'Network Error', error.message);
    }
  }

  /**
   * GET request
   * @param {string} url - Request URL
   * @param {Object} options - Request options
   * @returns {Promise} Response promise
   */
  get(url, options = {}) {
    return this.request(url, { ...options, method: 'GET' });
  }

  /**
   * POST request
   * @param {string} url - Request URL
   * @param {Object} data - Request body
   * @param {Object} options - Request options
   * @returns {Promise} Response promise
   */
  post(url, data, options = {}) {
    return this.request(url, { ...options, method: 'POST', body: data });
  }

  /**
   * PUT request
   * @param {string} url - Request URL
   * @param {Object} data - Request body
   * @param {Object} options - Request options
   * @returns {Promise} Response promise
   */
  put(url, data, options = {}) {
    return this.request(url, { ...options, method: 'PUT', body: data });
  }

  /**
   * DELETE request
   * @param {string} url - Request URL
   * @param {Object} options - Request options
   * @returns {Promise} Response promise
   */
  delete(url, options = {}) {
    return this.request(url, { ...options, method: 'DELETE' });
  }

  /**
   * PATCH request
   * @param {string} url - Request URL
   * @param {Object} data - Request body
   * @param {Object} options - Request options
   * @returns {Promise} Response promise
   */
  patch(url, data, options = {}) {
    return this.request(url, { ...options, method: 'PATCH', body: data });
  }

  /**
   * Set default headers
   * @param {Object} headers - Headers to set
   */
  setHeaders(headers) {
    this.defaultHeaders = { ...this.defaultHeaders, ...headers };
  }

  /**
   * Set authorization header
   * @param {string} token - Authorization token
   * @param {string} type - Authorization type (default: 'Bearer')
   */
  setAuth(token, type = 'Bearer') {
    this.setHeaders({ Authorization: `${type} ${token}` });
  }
}

/**
 * HTTP error class
 */
export class HttpError extends Error {
  constructor(status, statusText, message) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
    this.statusText = statusText;
  }
}

/**
 * Create an HTTP client instance
 * @param {string} baseURL - Base URL for requests
 * @param {Object} defaultHeaders - Default headers
 * @returns {HttpClient} HTTP client instance
 */
export function createHttpClient(baseURL = '', defaultHeaders = {}) {
  return new HttpClient(baseURL, defaultHeaders);
}

/**
 * Global HTTP client instance
 */
export const http = createHttpClient(); 