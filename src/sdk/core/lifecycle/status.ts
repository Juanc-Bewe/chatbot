/**
 * Checks if the SDK is properly initialized by verifying both state and DOM
 * @returns True if SDK is properly initialized and container exists in DOM
 */
export const isProperlyInitialized = (): boolean => {
  const { isInitialized } = require('../state');
  const containerExists = document.getElementById('chatsdk-container') !== null;

  return isInitialized && containerExists;
};

/**
 * Forces a re-initialization by cleaning up first, then calling init
 * Useful for debugging or handling edge cases
 * @param initFunction - The init function to call after cleanup
 * @param config - Configuration object for SDK initialization
 * @returns void
 */
export const forceReinit = (initFunction: (config: any) => void, config: any): void => {
  const { cleanup } = require('./cleanup');
  cleanup();
  initFunction(config);
};
