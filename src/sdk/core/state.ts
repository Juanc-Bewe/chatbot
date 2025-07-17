import type { Root } from 'react-dom/client';

// SDK State with proper types
/** Flag indicating whether the SDK has been initialized */
export let isInitialized: boolean = false;
/** Reference to the DOM container element for the chat widget */
export let container: HTMLDivElement | null = null;
/** Reference to the React root instance for rendering the chat widget */
export let root: Root | null = null;

/**
 * Debug function to show memory references and prove variable sharing
 * @returns Object with variable references and their memory locations
 */
export const debugState = () => {
  // These will be the SAME across multiple script loads
  console.log('🧠 Module Variables Memory Debug:');
  console.log('isInitialized reference:', isInitialized);
  console.log('container reference:', container);
  console.log('root reference:', root);

  // This shows the module scope binding
  console.log('📍 Module execution count:', ++moduleExecutionCount);

  return {
    isInitialized,
    container,
    root,
    executionCount: moduleExecutionCount,
  };
};

/** Counter to track how many times module executes */
let moduleExecutionCount = 0;

/**
 * Updates the SDK state with new values
 * @param newState - Partial state object containing properties to update
 * @returns void
 */
export const updateState = (
  newState: Partial<{
    isInitialized: boolean;
    container: HTMLDivElement | null;
    root: Root | null;
  }>,
) => {
  if (newState.isInitialized !== undefined) isInitialized = newState.isInitialized;
  if (newState.container !== undefined) container = newState.container;
  if (newState.root !== undefined) root = newState.root;
};

/**
 * Returns the current SDK state
 * @returns Object containing the current state of isInitialized, container, and root
 */
export const getState = () => ({
  isInitialized,
  container,
  root,
});

// Module executes immediately when loaded
moduleExecutionCount++;
console.log(`🚀 state.ts module executed (count: ${moduleExecutionCount})`);
