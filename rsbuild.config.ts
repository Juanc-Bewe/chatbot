import { defineConfig } from '@rsbuild/core';
import { pluginPreact } from '@rsbuild/plugin-preact';
import { pluginReact } from '@rsbuild/plugin-react';
import path from 'path';

export default defineConfig({
  source: {
    entry: { index: './src/lab/main.tsx' },
  },
  plugins: [pluginReact(), pluginPreact()],
  html: {
    template: './index.html',
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@sdk': path.resolve(__dirname, 'src/sdk'),
      '@lab': path.resolve(__dirname, 'src/lab'),
    },
  },
});
