import { container, updateState } from '../state';

/**
 * Completely destroys the chat widget by removing the container from DOM
 * and resetting the SDK state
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
 * Cleans up the SDK instance by removing DOM elements
 * Resets the SDK state to allow for re-initialization
 * @returns void
 */
export const cleanup = (): void => {
  // Remove container from DOM (Preact unmounts automatically)
  if (container) {
    container.remove();
  }

  // Reset state
  updateState({
    isInitialized: false,
    container: null,
  });

  console.log('SDK cleaned up');
};
