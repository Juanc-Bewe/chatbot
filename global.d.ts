/**
 * Global type declarations for the Chat SDK
 * This file extends the global Window interface and provides global variable declarations
 */

import type { SDKConfig } from "./src/sdk/types/config";

// Window interface extension for chatSdk
declare global {
  interface Window {
    chatSdk?: {
      // Core lifecycle functions
      init: (config: SDKConfig) => void;
      destroy: () => void;
      cleanup: () => void;
      show: () => void;
      hide: () => void;

      // State management functions
      getState: () => any;
      isProperlyInitialized: () => boolean;

      // Debug functions
      debugState: () => any;

      // Advanced functions
      forceReinit: (initFunction: (config: any) => void, config: any) => void;

      // Version info
      version: string;
    };
  }

  // Global namespace for broader compatibility
  var chatSdk: Window["chatSdk"];
}

export {}; // Make this file a module to avoid global scope pollution 