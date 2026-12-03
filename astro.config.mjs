// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://farhanmahmood.online',
  integrations: [sitemap()],
  prefetch: true,
  // Dev/preview server only; has no effect on the built site.
  server: {
    host: true, // listen on the LAN so phones on the same Wi-Fi can open it
    allowedHosts: ['.ngrok-free.app'], // any ngrok tunnel (free subdomains change on restart)
  },
});
