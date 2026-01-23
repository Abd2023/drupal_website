import { defineConfig } from 'vite';
import ViteRestart from 'vite-plugin-restart';

export default defineConfig({
  plugins: [
    // Automatically reload the browser when Twig or YML files change
    ViteRestart({
      restart: [
        './templates/**/*.twig',
        './components/**/*.twig',
        './*.theme',
        './*.yml'
      ],
    }),
  ],
  build: {
    // Output compiled assets to the 'dist' folder
    outDir: 'dist',
    // Do not empty the dist folder on every build (optional, usually good to safely keep)
    emptyOutDir: true,
    // Generate a manifest file so Drupal could theoretically map hashed filenames (if we went advanced)
    manifest: true,
    rollupOptions: {
      // The entry point for our CSS/JS
      input: {
        style: '/src/style.css',
        script: '/src/script.js',
      },
      output: {
        // Force consistent filenames so we don't have to change libraries.yml every build
        entryFileNames: 'script.js',
        assetFileNames: 'style.[ext]',
      },
    },
  },
  server: {
    // Configuration for the development server (HMR)
    host: '0.0.0.0',
    port: 5173,
    strictPort: true, 
    // Proxy the DDEV site so we can access it via Localhost:5173 if we wanted
    origin: 'https://canvas-projesi.ddev.site:5173'
  },
});
