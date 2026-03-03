import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { readFileSync, writeFileSync } from 'fs';
import { join } from 'path';

/** Strip leading slash or ./ from asset URLs in built JS/CSS so paths are plain filenames. */
function stripLeadingSlashFromAssets() {
  return {
    name: 'strip-leading-slash-assets',
    apply: 'build',
    generateBundle(_, bundle) {
      for (const file of Object.values(bundle)) {
        if (file.type !== 'chunk' && file.type !== 'asset') continue;
        const raw = file.type === 'chunk' ? file.code : file.source;
        if (typeof raw !== 'string') continue;
        let next = raw;
        // 1) Quoted strings: "/path" or "./path" -> "path" (but NOT static import specifiers — those need ./
        next = next.replace(/(["'])(\.?\/)([^"']+)(["'])/g, '$1$3$4');
        // 2) Restore "./" for static import specifiers so "from\"index-xxx.js\"" resolves (relative refs must start with ./
        next = next.replace(/\bfrom\s*(["'])([^./][^"']*\.js)\1/g, 'from$1./$2$1');
        // 3) Dynamic import: use same pattern as images — import(new URL("chunk.js", import.meta.url).href)
        next = next.replace(/import\s*\(\s*["']([^"']*\.js)["']\s*\)/g, 'import(new URL("$1",import.meta.url).href)');
        if (next === raw) continue;
        if (file.type === 'chunk') file.code = next;
        else file.source = next;
      }
    },
    closeBundle() {
      const htmlPath = join(process.cwd(), 'dist', 'index.html');
      try {
        let html = readFileSync(htmlPath, 'utf-8');
        html = html.replace(/((?:src|href)=)(["'])(\.?\/)([^"']+)(["'])/g, '$1$2$4$5');
        writeFileSync(htmlPath, html);
      } catch (_) {}
    },
  };
}

export default defineConfig({
  plugins: [react(), stripLeadingSlashFromAssets()],
  base: '',
  build: {
    outDir: 'dist',
    assetsDir: '',
    sourcemap: false,
    minify: true,
    rollupOptions: {
      output: {
        manualChunks: undefined,
        entryFileNames: '[name]-[hash].js',
        chunkFileNames: '[name]-[hash].js',
        assetFileNames: '[name]-[hash][extname]',
      },
    },
    chunkSizeWarningLimit: 600,
  },
});
