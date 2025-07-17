# My Framework - A Modern Frontend Framework Built from Scratch

A lightweight, performant frontend framework that provides all the essential tools for building modern web applications. Built from scratch to understand how popular frameworks work under the hood.

## 🚀 Features

### Core Framework Features
- **Virtual DOM**: Efficient DOM updates through virtual DOM diffing
- **Component System**: Pure function components with props and composition
- **State Management**: Centralized state with reducers and dispatcher pattern
- **Event Delegation**: High-performance event handling with centralized event management
- **Event Wrapper**: Automatic `preventDefault()` and `stopPropagation()` methods
- **DOM Manipulation**: Abstracted DOM operations for easy element creation and management

### Advanced Features
- **Routing**: URL-based navigation with route parameters and query strings
- **HTTP Client**: Full-featured HTTP client for API integration
- **Performance Optimizations**: Lazy rendering, debouncing, throttling, and memoization
- **Build System**: Modern ES modules with Rollup bundling

## 📦 Installation

### Direct Import
```html
<script type="module">
    import { h, createApp } from './path/to/frontend-framework.js';
</script>
```

### NPM Installation
```bash
npm install frontend-framework
```

## 🎯 Quick Start

### Basic Counter App
```html
<!DOCTYPE html>
<html>
<head>
    <title>My Framework App</title>
</head>
<body>
    <div id="app"></div>
    
    <script type="module">
        import { h, createApp } from './frontend-framework.js';
        
        // State
        const state = { count: 0 };
        
        // Reducers
        const reducers = {
            increment(state) {
                return { ...state, count: state.count + 1 };
            },
            decrement(state) {
                return { ...state, count: state.count - 1 };
            }
        };
        
        // View
        function Counter(state) {
            return h('div', {}, [
                h('h1', {}, `Count: ${state.count}`),
                h('button', { 
                    onClick: (e) => {
                        e.preventDefault(); // ✅ Available automatically!
                        app.dispatch({ type: 'increment' });
                    }
                }, 'Increment'),
                h('button', { 
                    onClick: (e) => {
                        e.preventDefault(); // ✅ Available automatically!
                        app.dispatch({ type: 'decrement' });
                    }
                }, 'Decrement')
            ]);
        }
        
        // Create and mount app
        const app = createApp(state, Counter, reducers);
        app.mount(document.getElementById('app'));
    </script>
</body>
</html>
```

## 📚 API Reference

### Core Functions

#### `h(tag, props, ...children)`
Creates a virtual DOM node.

**Parameters:**
- `tag` (string|Function): HTML tag name or component function
- `props` (Object): Element properties and attributes
- `children` (...any): Child nodes

**Returns:** Virtual DOM node

**Examples:**
```javascript
// Simple element
h('div', { class: 'container' }, 'Hello World')

// Element with event handler (now with automatic event wrapper!)
h('button', { 
    onClick: (e) => {
        e.preventDefault(); // ✅ Available automatically
        e.stopPropagation(); // ✅ Available automatically
        console.log('clicked');
    }
}, 'Click me')

// Nested elements
h('div', {}, [
    h('h1', {}, 'Title'),
    h('p', {}, 'Content')
])

// Component function
function MyComponent(props) {
    return h('div', {}, props.children);
}
```

#### `createApp(state, view, reducers)`
Creates an application instance.

**Parameters:**
- `state` (Object): Initial application state
- `view` (Function): Function that generates virtual DOM from state
- `reducers` (Object): Object mapping command types to reducer functions

**Returns:** App instance with methods:
- `mount(parent)`: Mounts the app to a DOM element
- `unmount()`: Unmounts the app
- `dispatch(command)`: Dispatches a command to update state
- `getState()`: Returns current state
- `getEventManager()`: Returns the event delegation manager

### Event Handling

The framework now uses **event delegation** for better performance and provides **automatic event wrappers**:

#### Event Delegation Benefits
- **Performance**: One event listener per event type instead of one per element
- **Memory**: Automatic cleanup prevents memory leaks
- **Scalability**: Better performance with many interactive elements

#### Automatic Event Wrapper
```javascript
// Form submission with automatic preventDefault
h('form', { 
    onSubmit: (e) => {
        e.preventDefault(); // ✅ Available automatically
        console.log('form submitted');
    }
}, [
    h('button', { type: 'submit' }, 'Submit')
])

// Event bubbling control
h('div', { onClick: () => console.log('div clicked') }, [
    h('button', { 
        onClick: (e) => {
            e.stopPropagation(); // ✅ Available automatically
            console.log('button clicked');
        }
    }, 'Click me')
])

// All event methods available
h('button', { 
    onClick: (e) => {
        e.preventDefault(); // ✅ Available
        e.stopPropagation(); // ✅ Available
        e.stopImmediatePropagation(); // ✅ Available
        console.log('clicked');
    }
}, 'Click me')
```

### State Management

#### Reducers
Reducers are pure functions that take state and payload, returning new state:

```javascript
const reducers = {
    addTodo(state, payload) {
        return {
            ...state,
            todos: [...state.todos, payload.todo]
        };
    },
    
    removeTodo(state, payload) {
        return {
            ...state,
            todos: state.todos.filter(todo => todo.id !== payload.id)
        };
    },
    
    toggleTodo(state, payload) {
        return {
            ...state,
            todos: state.todos.map(todo => 
                todo.id === payload.id 
                    ? { ...todo, completed: !todo.completed }
                    : todo
            )
        };
    }
};
```

#### Dispatching Commands
```javascript
app.dispatch({ type: 'addTodo', payload: { todo: newTodo } });
app.dispatch({ type: 'removeTodo', payload: { id: todoId } });
app.dispatch({ type: 'toggleTodo', payload: { id: todoId } });
```

### Event Delegation System

#### `createEventDelegationManager(container)`
Creates an event delegation manager for a specific container.

```javascript
import { createEventDelegationManager } from './frontend-framework.js';

const eventManager = createEventDelegationManager(document.getElementById('app'));
```

#### `setupGlobalEventDelegation(container)`
Sets up global event delegation for an application.

```javascript
import { setupGlobalEventDelegation } from './frontend-framework.js';

const eventManager = setupGlobalEventDelegation(document.getElementById('app'));
```

#### Event Manager Methods
- `registerHandler(element, eventType, handler)`: Register an event handler
- `unregisterHandler(element, eventType)`: Unregister an event handler
- `unregisterElement(element)`: Unregister all handlers for an element
- `destroy()`: Clean up all event listeners

### Routing

#### `createRouter(routes, defaultRoute)`
Creates a router instance for handling URL-based navigation.

**Parameters:**
- `routes` (Object): Route configurations
- `defaultRoute` (string): Default route path

**Example:**
```javascript
const routes = {
    '/': { handler: () => showHome() },
    '/todos': { handler: () => showTodos() },
    '/todos/:id': { 
        params: ['id'],
        handler: (params) => showTodo(params.id) 
    }
};

const router = createRouter(routes, '/');
```

#### Router Methods
- `navigate(path, updateHistory)`: Navigate to a route
- `getCurrentRoute()`: Get current route information
- `generateUrl(path, params, query)`: Generate URL with parameters

### HTTP Client

#### `createHttpClient(baseURL, defaultHeaders)`
Creates an HTTP client for API integration.

```javascript
const http = createHttpClient('https://api.example.com', {
    'Content-Type': 'application/json'
});

// GET request
const todos = await http.get('/todos');

// POST request
const newTodo = await http.post('/todos', { text: 'New todo' });

// PUT request
await http.put('/todos/1', { text: 'Updated todo' });

// DELETE request
await http.delete('/todos/1');
```

### Performance Utilities

#### `createLazyRenderer(container, items, renderItem, options)`
Creates a lazy renderer for large lists.

```javascript
const lazyRenderer = createLazyRenderer(
    container,
    largeList,
    renderItem,
    { itemHeight: 30, visibleItems: 10, buffer: 5 }
);
```

#### `debounce(func, wait)`
Debounces function calls for performance optimization.

```javascript
const debouncedSearch = debounce(searchFunction, 300);
```

#### `throttle(func, limit)`
Throttles function calls for performance optimization.

```javascript
const throttledScroll = throttle(scrollHandler, 100);
```

#### `memoize(fn)`
Memoizes function results for expensive computations.

```javascript
const memoizedCalculation = memoize(expensiveCalculation);
```

## 🏗️ Architecture

### Event Delegation Flow
1. **Setup**: One listener per event type on the app container
2. **Registration**: Event handlers stored in virtual DOM, registered with delegation system
3. **Handling**: Events bubble up, delegation system finds correct handler
4. **Cleanup**: Automatic cleanup when elements are destroyed

### Virtual DOM Structure
```javascript
{
  tag: 'div',
  props: { class: 'container' },
  children: [...],
  el: null, // Reference to real DOM element
  eventHandlers: new Map() // Event handlers for this element
}
```

### State Management Flow
1. **Initial State**: App starts with initial state
2. **User Action**: User interacts with UI
3. **Dispatch**: Action dispatched to state manager
4. **Reducer**: Pure function updates state
5. **Re-render**: Virtual DOM regenerated from new state
6. **DOM Update**: Only changed elements updated in real DOM

## 🚀 Performance Benefits

### Event Delegation
- **Before**: One event listener per element
- **After**: One event listener per event type
- **Result**: Better performance with many interactive elements

### Memory Management
- **Automatic cleanup**: Event listeners are properly removed when elements are destroyed
- **No memory leaks**: Centralized event management prevents orphaned listeners

### Developer Experience
- **Modern event handling**: Consistent with React, Vue, and other frameworks
- **Less boilerplate**: No need to manually call `preventDefault()` everywhere
- **Better debugging**: Centralized event management makes debugging easier

## 📁 Project Structure

```
framework/
├── runtime/
│   ├── src/
│   │   ├── index.js           # Main entry point
│   │   ├── virtual-dom.js     # Virtual DOM implementation
│   │   ├── dom.js             # DOM operations with event delegation
│   │   ├── events.js          # Event delegation system
│   │   ├── state.js           # State management
│   │   ├── app.js             # Application instance
│   │   ├── router.js          # Routing system
│   │   ├── http.js            # HTTP client
│   │   └── performance.js     # Performance utilities
│   ├── dist/                  # Built framework
│   └── package.json
└── README.md
```

## 🔧 Development

### Building
```bash
cd framework/runtime
npm run build
```

### Testing
```bash
npm run test
```

### Linting
```bash
npm run lint
npm run lint:fix
```

## 📖 Examples

See the `example/` directory for complete examples:
- **Simple Counter**: Basic state management and event handling
- **Advanced TODO App**: Full-featured app with routing, HTTP client, and performance optimizations

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

ISC 