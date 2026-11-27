import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';
// Repo is named Loxy49.github.io, so no "base" is needed
export default defineConfig({ site: 'https://loxy49.github.io', integrations: [svelte()], devToolbar: { enabled: false } });
