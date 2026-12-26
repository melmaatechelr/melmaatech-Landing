import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { publicFiles, publicAssets } from "./scripts/public-files.json";

import { pages } from "./src/lib/site";

const publicPaths = new Set([...publicFiles.map(file => "/" + file), ...publicAssets.map(file => "/assets/" + file)]);

// https://vitejs.dev/config/
export default defineConfig({
  // Public contains unrelated large files; publish only the explicit allowlist in the build script.
  publicDir: false,
  server: {
    host: "::",
    port: 8080,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
    rollupOptions: {
      output: {
        manualChunks: {
          ui: ['@radix-ui/react-dialog'],
          motion: ['framer-motion'],
          forms: ['react-hook-form', '@hookform/resolvers'],
        },
      },
    },
  },
  optimizeDeps: {
    include: ['react', 'react-dom', 'framer-motion', 'lucide-react'],
  },
  plugins: [
    react(),
    {
      name: "approved-public-files",
      configurePreviewServer(server) {
        // Use the same extensionless routes as the deployment rewrites.
        server.middlewares.use((req, _res, next) => {
          const pathname = req.url?.split("?")[0];
          if (pathname !== "/" && pages.some(page => page.path === pathname)) {
            req.url = pathname + "/index.html" + req.url!.slice(pathname!.length);
          }
          next();
        });
      },
      configureServer(server) {
        server.middlewares.use((request, _response, next) => {
          const pathname = request.url?.split("?")[0];
          if (pathname && publicPaths.has(pathname)) request.url = "/public" + request.url;
          next();
        });
      },
    },
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
