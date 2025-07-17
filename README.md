# KJAurora - A Frontend Web Framework Built from Scratch

A lightweight, modern frontend framework built from scratch to understand how popular frameworks like React, Vue, and Angular work under the hood.

## Features

- **Virtual DOM**: Efficient DOM updates through virtual DOM diffing
- **Component System**: Pure function components with props
- **State Management**: Centralized state with reducers and dispatcher
- **Event Delegation**: High-performance event handling with centralized event management
- **Event Wrapper**: Automatic `preventDefault()` and `stopPropagation()` methods
- **Routing**: URL-based navigation with route parameters and query strings
- **HTTP Client**: Full-featured HTTP client for API integration
- **Performance Optimizations**: Lazy rendering, debouncing, throttling, and memoization
- **Modern Build**: ES modules with Rollup bundling

## Quick Start

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd frontend-framework

# Install dependencies
cd framework/runtime
npm install

# Build the framework
npm run build
```

### Basic Usage

```html
<!DOCTYPE html>
<html>
<head>
    <title>My Framework App</title>
</head>
<body>
    <div id="app"></div>
    
    <script type="module">
        import { h, createApp } from './framework/runtime/dist/frontend-framework.js';
        
        // Define your state
        const initialState = {
            count: 0
        };
        
        // Define reducers
        const reducers = {
            increment(state) {
                return { ...state, count: state.count + 1 };
            }
        };
        
        // Define your view
        function Counter(state) {
            return h('div', {}, [
                h('h1', {}, `Count: ${state.count}`),
                h('button', { 
                    onClick: (e) => {
                        e.preventDefault(); // Available automatically!
                        app.dispatch({ type: 'increment' });
                    }
                }, 'Increment')
            ]);
        }
        
        // Create and mount app
        const app = createApp(initialState, Counter, reducers);
        app.mount(document.getElementById('app'));
    </script>
</body>
</html>
```

## API Reference

### `h(tag, props, ...children)`

Creates a virtual DOM node.

- `tag`: HTML tag name or component function
- `props`: Element properties and attributes
- `children`: Child nodes

```javascript
// Element with attributes
h('div', { class: 'container', id: 'app' }, 'Hello World')

// Element with event handlers (now with automatic event wrapper!)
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
```

### `createApp(state, view, reducers)`

Creates an application instance.

- `state`: Initial application state
- `view`: Function that generates virtual DOM from state
- `reducers`: Object mapping command types to reducer functions

Returns an app object with methods:
- `mount(parent)`: Mounts the app to a DOM element
- `unmount()`: Unmounts the app
- `dispatch(command)`: Dispatches a command to update state
- `getState()`: Returns current state
- `getEventManager()`: Returns the event delegation manager

### Event Handling

The framework now uses **event delegation** for better performance and provides **automatic event wrappers**:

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
```

### Reducers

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
            todos: state.todos.filter((_, index) => index !== payload.index)
        };
    }
};
```

### Routing

```javascript
import { createRouter } from './framework/runtime/dist/frontend-framework.js';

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

### HTTP Client

```javascript
import { createHttpClient } from './framework/runtime/dist/frontend-framework.js';

const http = createHttpClient('https://api.example.com');

// GET request
const todos = await http.get('/todos');

// POST request
const newTodo = await http.post('/todos', { text: 'New todo' });
```

## Project Structure

```
frontend-framework/
├── framework/
│   └── runtime/           # Main framework
│       ├── src/
│       │   ├── index.js   # Main entry point
│       │   ├── virtual-dom.js  # Virtual DOM implementation
│       │   ├── dom.js     # DOM operations with event delegation
│       │   ├── events.js  # Event delegation system
│       │   ├── state.js   # State management
│       │   ├── app.js     # Application instance
│       │   ├── router.js  # Routing system
│       │   ├── http.js    # HTTP client
│       │   └── performance.js # Performance utilities
│       ├── dist/          # Built framework
│       └── package.json
├── example/               # Example applications
│   ├── example.html       # Simple counter example
│   ├── todo-app.html      # Advanced TODO app
│   └── README.md
└── README.md
```

## Development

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

## How It Works

1. **Virtual DOM**: The framework creates a JavaScript representation of the DOM
2. **Components**: Pure functions that generate virtual DOM from state
3. **State Management**: Centralized state with immutable updates via reducers
4. **Event Delegation**: Single event listeners per event type for better performance
5. **Event Wrapping**: Automatic `preventDefault()` and `stopPropagation()` methods
6. **Rendering**: Virtual DOM is converted to real DOM and mounted
7. **Updates**: State changes trigger re-rendering with new virtual DOM

## Performance Benefits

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

## Example: TODO App

See `example/todo-app.html` for a complete TODO application demonstrating:
- State management with todos
- Event handling with automatic event wrappers
- Component composition
- Dynamic rendering based on state
- Routing and navigation
- HTTP client integration
- Performance optimizations

## License

ISC 