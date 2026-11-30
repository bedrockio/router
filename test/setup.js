import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// Testing Library only cleans up on its own when the test functions are globals.
afterEach(() => {
  cleanup();
});

Object.defineProperty(window, 'scrollTo', {
  value: () => {},
  writable: true,
});
