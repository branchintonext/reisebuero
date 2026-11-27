import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://reisebuero.example.com',
  redirects: {
    '/feelings-engine': '/',
    '/the-trip-finder/results': '/results'
  }
});
