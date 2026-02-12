import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://glueckskeksninja.de',
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto',
  },
});
