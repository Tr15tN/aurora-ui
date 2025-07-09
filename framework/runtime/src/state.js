/**
 * State management with reducers and dispatcher
 */

/**
 * Dispatcher for managing state updates
 */
class Dispatcher {
  constructor() {
    this.handlers = new Map();
  }

  /**
   * Registers a command handler
   * @param {string} commandType - Type of command
   * @param {Function} handler - Command handler function
   */
  register(commandType, handler) {
    this.handlers.set(commandType, handler);
  }

  /**
   * Dispatches a command
   * @param {Object} command - Command object with type and payload
   * @param {Object} state - Current state
   * @returns {Object} New state
   */
  dispatch(command, state) {
    const handler = this.handlers.get(command.type);
    if (!handler) {
      throw new Error(`No handler registered for command type: ${command.type}`);
    }
    return handler(state, command.payload);
  }
}

/**
 * Creates a state manager
 * @param {Object} initialState - Initial state
 * @param {Object} reducers - Reducer functions
 * @returns {Object} State manager with dispatch and getState methods
 */
export function createStateManager(initialState, reducers) {
  const dispatcher = new Dispatcher();
  let currentState = { ...initialState };

  // Register all reducers
  for (const [commandType, reducer] of Object.entries(reducers)) {
    dispatcher.register(commandType, reducer);
  }

  return {
    /**
     * Dispatches a command
     * @param {Object} command - Command object
     */
    dispatch(command) {
      currentState = dispatcher.dispatch(command, currentState);
      return currentState;
    },

    /**
     * Gets current state
     * @returns {Object} Current state
     */
    getState() {
      return currentState;
    }
  };
}

/**
 * Example reducers for TODO app
 */
export const todoReducers = {
  /**
   * Adds a new todo
   * @param {Object} state - Current state
   * @param {Object} payload - Todo data
   * @returns {Object} New state
   */
  addTodo(state, payload) {
    return {
      ...state,
      todos: [...state.todos, { id: Date.now(), text: payload.text, completed: false }]
    };
  },

  /**
   * Removes a todo
   * @param {Object} state - Current state
   * @param {Object} payload - Todo index
   * @returns {Object} New state
   */
  removeTodo(state, payload) {
    return {
      ...state,
      todos: state.todos.filter((_, index) => index !== payload.index)
    };
  },

  /**
   * Updates a todo
   * @param {Object} state - Current state
   * @param {Object} payload - Todo update data
   * @returns {Object} New state
   */
  updateTodo(state, payload) {
    const newTodos = [...state.todos];
    newTodos[payload.index] = { ...newTodos[payload.index], text: payload.text };
    return {
      ...state,
      todos: newTodos
    };
  },

  /**
   * Toggles todo completion
   * @param {Object} state - Current state
   * @param {Object} payload - Todo index
   * @returns {Object} New state
   */
  toggleTodo(state, payload) {
    const newTodos = [...state.todos];
    newTodos[payload.index] = { ...newTodos[payload.index], completed: !newTodos[payload.index].completed };
    return {
      ...state,
      todos: newTodos
    };
  }
}; 