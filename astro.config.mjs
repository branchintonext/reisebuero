import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://reisebuero.pages.dev',
  redirects: {
    '/feelings-engine': '/',
    '/the-trip-finder/results': '/results'
  }
});
