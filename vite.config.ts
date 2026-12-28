import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { resolve, relative, dirname } from 'node:path';
import { readdirSync, existsSync } from 'node:fs';

function getProjectEntries() {
  const entries: Record<string, string> = {
    main: resolve(__dirname, 'index.html'),
  };

  const projectsDir = resolve(__dirname, 'projects');
  if (!existsSync(projectsDir)) return entries;

  for (const folder of readdirSync(projectsDir, { withFileTypes: true })) {
    if (folder.isDirectory()) {
      const htmlPath = resolve(projectsDir, folder.name, 'index.html');
      if (existsSync(htmlPath)) {
        const key = relative(__dirname, dirname(htmlPath)).replace(/\\/g, '/');
        entries[key] = htmlPath;
      }
    }
  }
  return entries;
}

export default defineConfig({
  base: '/frontend-forge-30/',
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: getProjectEntries(),
    },
  },
});