import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const projectRoot = fileURLToPath(new URL('.', import.meta.url));
const isGitHubPagesBuild = process.env.GITHUB_PAGES === 'true';
const inputs = {
  main: resolve(projectRoot, 'index.html'),
};

if (!isGitHubPagesBuild) {
  inputs.mapComparison = resolve(projectRoot, 'map-comparison.html');
}

export default defineConfig({
  base: isGitHubPagesBuild ? '/NCLL-portal-gcds-example/' : '/',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: inputs,
    },
  },
});
