import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: ['src/server.ts'],
  platform: 'node',
  format: ['esm'],
  dts: false,
  deps: {
    // shared ships TypeScript source, so it must be compiled into the API bundle
    alwaysBundle: ['@deskvio/shared'],
  },
});
