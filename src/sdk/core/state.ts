import type { Root } from 'react-dom/client';

// SDK State with proper types
/** Flag indicating whether the SDK has been initialized */
export let isInitialized: boolean = false;
/** Reference to the DOM container element for the chat widget */
export let container: HTMLDivElement | null = null;
/** Reference to the React root instance for rendering the chat widget */
export let root: Root | null = null;
/** Flag indicating whether the iframe is currently visible */
export let isIframeVisible: boolean = false;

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
  console.log('isIframeVisible reference:', isIframeVisible);

  // This shows the module scope binding
  console.log('📍 Module execution count:', ++moduleExecutionCount);

  return {
    isInitialized,
    container,
    root,
    isIframeVisible,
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
    isIframeVisible: boolean;
  }>,
) => {
  if (newState.isInitialized !== undefined) isInitialized = newState.isInitialized;
  if (newState.container !== undefined) container = newState.container;
  if (newState.root !== undefined) root = newState.root;
  if (newState.isIframeVisible !== undefined) isIframeVisible = newState.isIframeVisible;
};

/**
 * Toggles the iframe visibility state
 * @returns boolean - The new iframe visibility state
 */
export const toggleIframeVisibility = (): boolean => {
  isIframeVisible = !isIframeVisible;
  return isIframeVisible;
};

/**
 * Returns the current SDK state
 * @returns Object containing the current state of isInitialized, container, root, and isIframeVisible
 */
export const getState = () => ({
  isInitialized,
  container,
  root,
  isIframeVisible,
});

// Module executes immediately when loaded
moduleExecutionCount++;
console.log(`🚀 state.ts module executed (count: ${moduleExecutionCount})`);
