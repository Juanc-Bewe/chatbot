export * from './config';
export * from './widget';

// Window interface extension for chatSdk
declare global {
  interface Window {
    chatSdk?: {
      // Core lifecycle functions
      init: (config: import('./config').SDKConfig) => void;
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
  var chatSdk: Window['chatSdk'];
}
