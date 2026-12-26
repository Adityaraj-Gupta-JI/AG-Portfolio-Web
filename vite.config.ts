import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { projects } from './src/projects';
import { writePages } from './scripts/pages.mjs';

export default defineConfig({
  publicDir: 'public/site',
  plugins: [
    react(),
    {
      name: 'portfolio-pages',
      apply: 'build',
      writeBundle({ dir }) {
        writePages(dir, projects);
      },
    },
  ],
});
