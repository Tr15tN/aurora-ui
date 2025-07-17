# My Framework - Example Project

This example demonstrates all the features of the My Framework frontend framework, including the new event delegation system and improved event handling.

## 🚀 Quick Start

### Option 1: Use the Server Scripts (Recommended)
**Windows:**
```bash
start-server.bat
```

**Mac/Linux:**
```bash
chmod +x start-server.sh
./start-server.sh
```

### Option 2: Manual Server Setup
Since the framework uses ES modules, you need to run it through a local server due to CORS restrictions.

**Python (if installed):**
```bash
python -m http.server 8000
```

**Node.js (if installed):**
```bash
npx http-server -p 8000
```

**PHP (if installed):**
```bash
php -S localhost:8000
```

### Access the Examples
Once the server is running, visit:
- **Advanced TODO App**: http://localhost:8000/example/todo-app.html
- **Simple Counter**: http://localhost:8000/example/example.html

## ⚠️ Important Note
**Do not open the HTML files directly in your browser!** This will cause CORS errors because browsers block ES module imports from `file://` URLs. Always use a local server.

## Features Demonstrated

### ✅ Core Framework Features
- **Virtual DOM**: Efficient rendering and updates
- **Component System**: Reusable, composable components
- **State Management**: Centralized state with reducers
- **Event Delegation**: High-performance event handling with centralized event management
- **Event Wrapper**: Automatic `preventDefault()` and `stopPropagation()` methods

### ✅ Advanced Features
- **Routing**: URL-based navigation and state management
- **HTTP Client**: API integration and data fetching
- **Performance Optimizations**: Lazy rendering for large lists
- **Form Handling**: Input management and validation with automatic event handling

### ✅ UI/UX Features
- **Responsive Design**: Works on all screen sizes
- **Modern Styling**: Beautiful gradient design
- **Interactive Elements**: Hover effects and animations
- **Loading States**: User feedback during operations

## How to Use

1. **Start the server** using one of the methods above
2. **Open** http://localhost:8000/example/todo-app.html in your browser
3. **Try all the features**:
   - Add, edit, and delete todos
   - Toggle todo completion
   - Filter by status (All, Active, Completed)
   - View the performance demo with 10,000 items

## Code Structure

### State Management
```javascript
const initialState = {
    todos: [],
    loading: false,
    error: null,
    filter: 'all'
};

const reducers = {
    addTodo(state, payload) { /* ... */ },
    toggleTodo(state, payload) { /* ... */ },
    // ... more reducers
};
```

### Components
```javascript
function TodoApp(state) {
    return h('div', { class: 'app-container' }, [
        Header(),
        Navigation(state, app),
        Content(state, app)
    ]);
}
```

### Event Handling with Event Delegation
```javascript
// Form submission with automatic preventDefault
h('form', {
    onSubmit: (e) => {
        e.preventDefault(); // ✅ Available automatically!
        app.dispatch({ 
            type: 'addTodo', 
            payload: { text: inputValue } 
        });
    }
}, [
    h('button', { type: 'submit' }, 'Add Todo')
])

// Button click with event wrapper
h('button', {
    onClick: (e) => {
        e.preventDefault(); // ✅ Available automatically!
        e.stopPropagation(); // ✅ Available automatically!
        app.dispatch({ type: 'toggleTodo', payload: { id: todoId } });
    }
}, 'Toggle Todo')
```

### Performance Features
```javascript
const lazyRenderer = createLazyRenderer(
    container,
    largeList,
    renderItem,
    { itemHeight: 30, visibleItems: 10, buffer: 5 }
);
```

## Framework Benefits Demonstrated

1. **Declarative UI**: Components describe what the UI should look like
2. **Predictable State**: All state changes go through reducers
3. **Performance**: Only necessary DOM updates are made
4. **Event Delegation**: High-performance event handling with centralized management
5. **Developer Experience**: Clean, readable code structure with automatic event wrappers
6. **Scalability**: Easy to add new features and components

## Event Delegation Benefits

### Performance Improvements
- **Before**: One event listener per interactive element
- **After**: One event listener per event type
- **Result**: Better performance with many interactive elements

### Memory Management
- **Automatic cleanup**: Event listeners are properly removed when elements are destroyed
- **No memory leaks**: Centralized event management prevents orphaned listeners

### Developer Experience
- **Modern event handling**: Consistent with React, Vue, and other frameworks
- **Less boilerplate**: No need to manually call `preventDefault()` everywhere
- **Better debugging**: Centralized event management makes debugging easier

## Event Handling Examples

### Form Handling
```javascript
// Automatic preventDefault for form submission
h('form', {
    onSubmit: (e) => {
        e.preventDefault(); // ✅ Available automatically!
        handleFormSubmit();
    }
}, [
    h('input', { type: 'text', name: 'title' }),
    h('button', { type: 'submit' }, 'Submit')
])
```

### Event Bubbling Control
```javascript
// Automatic stopPropagation for nested elements
h('div', { onClick: () => console.log('div clicked') }, [
    h('button', {
        onClick: (e) => {
            e.stopPropagation(); // ✅ Available automatically!
            console.log('button clicked');
        }
    }, 'Click me')
])
```

### All Event Methods Available
```javascript
h('button', {
    onClick: (e) => {
        e.preventDefault(); // ✅ Available
        e.stopPropagation(); // ✅ Available
        e.stopImmediatePropagation(); // ✅ Available
        console.log('clicked');
    }
}, 'Click me')
```

## Troubleshooting

### CORS Errors
If you see CORS errors, make sure you're running through a local server, not opening the file directly.

### Module Not Found
If the framework doesn't load, check that the server is running and you're accessing the correct URL.

### Server Won't Start
Make sure you have one of these installed:
- Python 3.x
- Node.js
- PHP

### Event Handling Issues
- Make sure you're using the new event wrapper syntax with `(e) =>` parameter
- Event methods like `preventDefault()` and `stopPropagation()` are now available automatically
- Event delegation is handled automatically by the framework

## Next Steps

Try extending this example by:
- Adding more todo properties (priority, due date, categories)
- Implementing drag-and-drop reordering
- Adding search and filtering
- Creating multiple todo lists
- Adding user authentication
- Implementing real API integration
- Testing the performance benefits of event delegation with many interactive elements

This example shows how My Framework provides all the tools needed to build modern, performant web applications with excellent developer experience! 