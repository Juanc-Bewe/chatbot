# Chat SDK

A React-based chat widget SDK that provides easy integration of chat functionality into web applications.

## 📦 Installation

```bash
npm install @your-org/chat-sdk
# or
yarn add @your-org/chat-sdk
# or
bun add @your-org/chat-sdk
```

## 🚀 Quick Start

```typescript
import { init } from '@your-org/chat-sdk';

// Initialize the chat widget with basic configuration
init({
  apiKey: 'your-api-key',
  theme: 'light',
  position: {
    vertical: 'bottom',
    horizontal: 'right'
  }
});

// Or use legacy string format (still supported)
init({
  apiKey: 'your-api-key',
  theme: 'dark',
  position: 'bottom-left'
});
```

## 📚 SDK Functions

### Initialization

#### `init(config: SDKConfig): void`
Initializes the Chat SDK with the provided configuration. Creates a container element, renders the ChatWidget component, and updates the SDK state.

**Parameters:**
- `config: SDKConfig` - Configuration object for SDK initialization

**Example:**
```typescript
import { init } from '@your-org/chat-sdk';

init({
  apiKey: 'your-api-key',
  theme: 'dark',
  position: 'bottom-left'
});
```

**Note:** If the SDK is already initialized, subsequent calls will be ignored with a warning.

### Lifecycle Management

#### `show(): void`
Shows the chat widget by setting its display style to 'block'.

```typescript
import { show } from '@your-org/chat-sdk';

show(); // Makes the chat widget visible
```

#### `hide(): void`
Hides the chat widget by setting its display style to 'none'.

```typescript
import { hide } from '@your-org/chat-sdk';

hide(); // Hides the chat widget
```

#### `destroy(): void`
Completely destroys the chat widget by unmounting the React component, removing the container from DOM, and resetting the SDK state.

```typescript
import { destroy } from '@your-org/chat-sdk';

destroy(); // Completely removes the chat widget
```

#### `cleanup(): void`
Cleans up the SDK instance by unmounting React components and removing DOM elements. Resets the SDK state to allow for re-initialization.

```typescript
import { cleanup } from '@your-org/chat-sdk';

cleanup(); // Cleans up and allows re-initialization
```

#### `isProperlyInitialized(): boolean`
Checks if the SDK is properly initialized by verifying both state and DOM.

```typescript
import { isProperlyInitialized } from '@your-org/chat-sdk';

if (isProperlyInitialized()) {
  console.log('SDK is ready to use');
}
```

#### `forceReinit(initFunction: Function, config: SDKConfig): void`
Forces a re-initialization by cleaning up first, then calling init. Useful for debugging or handling edge cases.

```typescript
import { forceReinit, init } from '@your-org/chat-sdk';

const newConfig = { apiKey: 'new-key', theme: 'light' };
forceReinit(init, newConfig);
```

### State Management

#### `getState(): SDKState`
Returns the current SDK state containing initialization status, container reference, and React root.

```typescript
import { getState } from '@your-org/chat-sdk';

const { isInitialized, container, root } = getState();
console.log('SDK initialized:', isInitialized);
```

#### `updateState(newState: Partial<SDKState>): void`
Updates the SDK state with new values. Used internally by the SDK.

#### `debugState(): SDKState`
Debug function that shows memory references and module execution count. Useful for development and troubleshooting.

```typescript
import { debugState } from '@your-org/chat-sdk';

debugState(); // Logs state information to console
```

## 🔧 Configuration

### SDKConfig Interface

```typescript
interface SDKConfig {
  /** Optional API key for authentication with the chat service */
  apiKey?: string;
  /** Theme setting for the chat widget appearance */
  theme?: 'light' | 'dark';
  /** Position of the chat widget on the screen */
  position?: {
    /** Vertical positioning of the widget */
    vertical: 'top' | 'bottom';
    /** Horizontal positioning of the widget */
    horizontal: 'left' | 'right';
  } | 'bottom-right' | 'bottom-left'; // Legacy format still supported
  /** Additional configuration properties for extensibility */
  [key: string]: any;
}
```

### Configuration Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `apiKey` | `string` | `undefined` | API key for authentication |
| `theme` | `'light' \| 'dark'` | `'light'` | Visual theme of the widget |
| `position` | `object \| string` | `{ vertical: 'bottom', horizontal: 'right' }` | Widget position on screen |

### Position Configuration

The `position` option supports both object and legacy string formats:

#### Object Format (Recommended)
```typescript
position: {
  vertical: 'top' | 'bottom',    // Vertical positioning
  horizontal: 'left' | 'right'   // Horizontal positioning
}
```

#### Legacy String Format (Still Supported)
```typescript
position: 'bottom-right' | 'bottom-left'
```

#### Available Position Combinations
- `{ vertical: 'bottom', horizontal: 'right' }` - Bottom right corner
- `{ vertical: 'bottom', horizontal: 'left' }` - Bottom left corner  
- `{ vertical: 'top', horizontal: 'right' }` - Top right corner
- `{ vertical: 'top', horizontal: 'left' }` - Top left corner

## 🏗️ State Management

The SDK uses a centralized state management system with the following structure:

### State Variables

- **`isInitialized: boolean`** - Flag indicating whether the SDK has been initialized
- **`container: HTMLDivElement | null`** - Reference to the DOM container element for the chat widget
- **`root: Root | null`** - Reference to the React root instance for rendering the chat widget

### State Flow

1. **Initialization**: When `init()` is called, the SDK creates a container, renders the React component, and updates state
2. **Lifecycle Management**: Functions like `show()`, `hide()`, and `destroy()` manipulate the widget without changing initialization state
3. **Cleanup**: The `cleanup()` function resets all state variables and removes DOM elements

### State Safety

- The SDK prevents duplicate initialization through state checks
- Container existence is verified before DOM manipulation
- React root is properly unmounted to prevent memory leaks
- State updates are atomic and consistent

## 💡 Usage Examples

### Basic Integration

```typescript
import { init, show, hide } from '@your-org/chat-sdk';

// Initialize with new position format
init({
  apiKey: 'your-api-key',
  theme: 'light',
  position: {
    vertical: 'bottom',
    horizontal: 'right'
  }
});

// Control visibility
document.getElementById('show-chat').onclick = () => show();
document.getElementById('hide-chat').onclick = () => hide();
```

### Position Examples

```typescript
import { init } from '@your-org/chat-sdk';

// Top-left floating button
init({
  apiKey: 'your-api-key',
  position: {
    vertical: 'top',
    horizontal: 'left'
  }
});

// Bottom-left with dark theme
init({
  apiKey: 'your-api-key',
  theme: 'dark',
  position: {
    vertical: 'bottom', 
    horizontal: 'left'
  }
});

// Legacy format (still supported)
init({
  apiKey: 'your-api-key',
  position: 'bottom-right'
});
```

### Advanced Usage with State Monitoring

```typescript
import { 
  init, 
  getState, 
  isProperlyInitialized,
  cleanup 
} from '@your-org/chat-sdk';

// Initialize with error handling
try {
  init({ apiKey: 'your-api-key' });
  
  if (isProperlyInitialized()) {
    console.log('Chat SDK ready');
  }
} catch (error) {
  console.error('Failed to initialize chat SDK:', error);
}

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
  cleanup();
});
```

### Dynamic Reconfiguration

```typescript
import { cleanup, init } from '@your-org/chat-sdk';

// Change theme dynamically
function switchTheme(newTheme: 'light' | 'dark') {
  cleanup();
  init({
    apiKey: 'your-api-key',
    theme: newTheme
  });
}
```

## 🔍 Debugging

Use the debug function to inspect SDK state:

```typescript
import { debugState } from '@your-org/chat-sdk';

// View current state and memory references
const state = debugState();
console.log('Current state:', state);
```

## 🎨 Floating Button Features

The Chat SDK features a modern floating circular button with the following capabilities:

### Visual Design
- **Circular Shape**: Clean, modern circular design
- **Professional Icons**: SVG-based chat icons for crisp display at any size
- **Smooth Animations**: Hover and click animations with scale effects
- **Theme Support**: Adapts to light/dark theme configurations
- **Responsive**: Automatically adjusts positioning on mobile devices

### Positioning
- **Flexible Positioning**: Support for all four corners (top/bottom + left/right)
- **Fixed Positioning**: Stays in place during page scrolling
- **Mobile Optimized**: Reduced margins on smaller screens
- **Z-Index Management**: Properly layered above other content

### Accessibility
- **Screen Reader Support**: Proper ARIA labels and roles
- **Keyboard Navigation**: Full keyboard accessibility support
- **Focus Management**: Clear focus indicators for keyboard users
- **Semantic HTML**: Proper button semantics for assistive technologies

### Customization Options
- **Size Variants**: Small (48px), Medium (56px), Large (64px)
- **Theme Variants**: Primary and secondary styling options
- **Custom Colors**: Override background colors as needed
- **Icon Flexibility**: Support for custom icons, SVGs, or emoji

### Example Configurations

```typescript
// Large button in top-left with custom color
init({
  apiKey: 'your-api-key',
  position: { vertical: 'top', horizontal: 'left' },
  theme: 'dark'
});

// Small button in bottom-right (default)
init({
  apiKey: 'your-api-key',
  theme: 'light'  // position defaults to bottom-right
});
```

## 🏛️ Architecture

The SDK follows a modular architecture:

- **Core Module**: Contains initialization, lifecycle, and state management
- **Components Module**: React components for the chat widget and floating button
- **Types Module**: TypeScript interfaces and type definitions

### Module Structure

```
src/sdk/
├── core/           # Core functionality
│   ├── init.ts     # SDK initialization
│   ├── lifecycle.ts # Widget lifecycle management
│   └── state.ts    # State management
├── components/     # React components
├── types/         # TypeScript definitions
└── index.tsx      # Main SDK exports
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📝 License

[Add your license information here]
