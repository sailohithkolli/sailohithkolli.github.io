import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// User-pages site lives at https://<username>.github.io with base "/"
// If you ever move to a project-pages repo, set base to "/<repo-name>/"
export default defineConfig({
  site: 'https://sailohithkolli.github.io',
  base: '/',
  integrations: [tailwind()],
  build: {
    inlineStylesheets: 'auto',
  },
});
