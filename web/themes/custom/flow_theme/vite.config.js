import { defineConfig } from 'vite';
import VitePluginRestart from 'vite-plugin-restart';

export default defineConfig({
  plugins: [
    VitePluginRestart({
      restart: ['../../**/*.theme', 'dist/manifest.json', '**/*.twig'],
    }),
  ],
  base: '/themes/custom/flow_theme/dist/',
  build: {
    // Generate a manifest file for Drupal to read
    manifest: true,
    outDir: 'dist',
    rollupOptions: {
      // Entry points for our CSS and JS
      input: {
        app: 'src/main.js',
        style: 'src/style.css',
      },
      output: {
        entryFileNames: '[name].js',
        assetFileNames: '[name].[ext]',
      },
    },
  },
  server: {
    // Required for DDEV to access the Vite server
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    origin: 'https://canvas-projesi.ddev.site:5173',
  },
});
