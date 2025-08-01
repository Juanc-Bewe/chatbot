import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/preact';
import { afterEach } from 'vitest';

// Cleanup DOM después de cada test
afterEach(() => {
  cleanup();
});
