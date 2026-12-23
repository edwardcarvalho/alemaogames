import { defineConfig } from 'astro/config';
import { SITE } from './src/config.ts';

export default defineConfig({
  site: SITE,
  // CSS embutido no HTML: uma requisição a menos para mostrar a página
  build: { inlineStylesheets: 'always' },
});
