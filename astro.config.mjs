// @ts-check
import { defineConfig } from 'astro/config';

// BASE permite publicar a prévia numa subpasta (ex.: BASE=/novo/ npm run build)
export default defineConfig({
  site: 'https://eduardobsantoss.github.io',
  base: process.env.BASE ?? '/',
  trailingSlash: 'ignore',
});
