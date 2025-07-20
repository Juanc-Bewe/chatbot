import React from 'react';
import { createRoot } from 'react-dom/client';
import { ChatWidget } from '../components';
import type { SDKConfig } from '../types';
import { isInitialized, updateState } from './state';

/**
 * Initializes the Chat SDK with the provided configuration
 * Creates a container element, renders the ChatWidget component, and updates the SDK state
 * Automatically attaches SDK functions to window.chatSdk for global access
 * @param config - Configuration object for SDK initialization
 * @returns void
 * @throws Will silently return if SDK is already initialized
 */
export const init = (config: SDKConfig): void => {
  // Early return if already initialized
  if (isInitialized) {
    console.warn('Chat SDK is already initialized. Ignoring duplicate initialization.');
    return;
  }

  // Check if container already exists in DOM (edge case)
  const existingContainer = document.getElementById('chatsdk-container');
  if (existingContainer) {
    console.warn('Container already exists in DOM. Removing before re-initialization.');
    existingContainer.remove();
  }

  // Create container (iframe, div, etc.)
  const newContainer = document.createElement('div');
  newContainer.id = 'chatsdk-container';
  document.body.appendChild(newContainer);

  // Render React app inside container
  const newRoot = createRoot(newContainer);
  newRoot.render(React.createElement(ChatWidget, { config }));

  updateState({
    container: newContainer,
    root: newRoot,
    isInitialized: true,
  });

  // Always attach to window for global access
  attachToWindow();

  console.log('SDK initialized');
};

/**
 * Attaches SDK functions to window.chatSdk for global access
 * This enables window.chatSdk.show(), window.chatSdk.hide(), etc.
 * Only runs in ESM/CJS environments - UMD builds already have global access
 * @returns void
 */
const attachToWindow = (): void => {
  if (typeof window === 'undefined') {
    console.warn('Window is not available, cannot attach SDK to global scope');
    return;
  }

  // Check if we're already in a UMD environment (library already globally available)
  if ((window as any).chatSdk) {
    console.log('SDK already available globally (UMD build)');
    return;
  }

  // Dynamically import all SDK functions to avoid circular dependencies
  import('../index')
    .then((sdk) => {
      (window as any).chatSdk = sdk;
      console.log('SDK attached to window.chatSdk (ESM/CJS build)');
    })
    .catch((error) => {
      console.warn('Failed to attach SDK to window:', error);
    });
};
