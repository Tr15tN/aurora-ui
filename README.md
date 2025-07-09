# My Framework - A Frontend Web Framework Built from Scratch

A lightweight, modern frontend framework built from scratch to understand how popular frameworks like React, Vue, and Angular work under the hood.

## Features

- **Virtual DOM**: Efficient DOM updates through virtual DOM diffing
- **Component System**: Pure function components with props
- **State Management**: Centralized state with reducers and dispatcher
- **Event Handling**: Clean event listener management
- **Modern Build**: ES modules with Rollup bundling

## Quick Start

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd frontend-framework

# Install dependencies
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
                    onClick: () => app.dispatch({ type: 'increment' })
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

// Element with event handlers
h('button', { onClick: () => console.log('clicked') }, 'Click me')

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

## Project Structure

```
frontend-framework/
├── packages/
│   └── runtime/           # Main framework
│       ├── src/
│       │   ├── index.js   # Main entry point
│       │   ├── virtual-dom.js  # Virtual DOM implementation
│       │   ├── dom.js     # DOM operations
│       │   ├── state.js   # State management
│       │   └── app.js     # Application instance
│       ├── dist/          # Built framework
│       └── package.json
├── example.html           # Example application
└── README.md
```

## Development

### Building

```bash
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
4. **Rendering**: Virtual DOM is converted to real DOM and mounted
5. **Updates**: State changes trigger re-rendering with new virtual DOM

## Example: TODO App

See `example.html` for a complete TODO application demonstrating:
- State management with todos
- Event handling for adding and toggling todos
- Component composition
- Dynamic rendering based on state

## License

ISC 