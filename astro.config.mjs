// @ts-check
import { defineConfig, envField } from 'astro/config';
import tailwindcss from "@tailwindcss/vite";
import react from '@astrojs/react';
import vercel from '@astrojs/vercel';
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
   site: "https://www.vincode.dev", 
   output: "static",
   // Astro 7 defaults to JSX whitespace. Keep the previous HTML compression.
   compressHTML: true,
   redirects: {
      "/contact": "/contacto",
      "/servicios/creacion-paginas-web-e-commerce": {
         status: 301,
         destination: "/servicios/desarrollo-de-tiendas-online",
      },
      "/servicios/punto-de-venta": {
         status: 301,
         destination: "/servicios/sistema-de-inventario-y-punto-de-venta",
      },
      "/services/point-of-service": {
         status: 301,
         destination: "/servicios/sistema-de-inventario-y-punto-de-venta",
      },
   },
   
   build: {
      inlineStylesheets: "always",
   },

   vite: {
      plugins: [tailwindcss()],
   },

   integrations: [
      react(),
      sitemap({
         serialize(item) {
            return item;
         },
         filter: (page) => !page.includes('/404'),
      }),
],

   env: {
      schema: {
         WEB3FORMS_KEY: envField.string({ context: 'client', access: 'public' }),
      }
   },

   adapter: vercel({}),
});