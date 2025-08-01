import path from 'node:path';
import { pluginPreact } from '@rsbuild/plugin-preact';
import { defineConfig } from '@rslib/core';

export default defineConfig({
  source: {
    entry: { index: './src/sdk/index.tsx' },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@sdk': path.resolve(__dirname, 'src/sdk'),
    },
  },
  lib: [
    // ESM for modern bundlers (tree-shaking)
    {
      bundle: true,
      dts: true,
      format: 'esm',
      output: {
        distPath: {
          root: './dist/esm',
        },
      },
    },
    // UMD for direct browser use (fully bundled)
    {
      bundle: true,
      format: 'umd',
      umdName: 'chatSdk',
      output: {
        distPath: {
          root: './dist/umd',
        },
        injectStyles: true,
      },
    },
  ],
  output: {
    target: 'web',
  },
  plugins: [pluginPreact()],
});
