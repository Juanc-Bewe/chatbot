import { container, root, updateState } from '../state';

/**
 * Completely destroys the chat widget by unmounting the React component,
 * removing the container from DOM, and resetting the SDK state
 * @returns void
 */
export const destroy = (): void => {
  if (!container) {
    console.error('Container not found');
    return;
  }
  cleanup();
};

/**
 * Cleans up the SDK instance by unmounting React components and removing DOM elements
 * Resets the SDK state to allow for re-initialization
 * @returns void
 */
export const cleanup = (): void => {
  // Unmount React root
  if (root) {
    root.unmount();
  }

  // Remove container from DOM
  if (container) {
    container.remove();
  }

  // Reset state
  updateState({
    isInitialized: false,
    container: null,
    root: null,
  });

  console.log('SDK cleaned up');
};
