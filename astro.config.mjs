// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://lapirca.com.ar',
  output: 'static',
  compressHTML: true,
});
