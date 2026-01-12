// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: ["@nuxt/icon"],
  css: [
    "@/assets/styles/fonts.css",
    "@/assets/styles/variables.css",
    "@/assets/styles/reset.scss",
  ],

  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: '@use "assets/styles/mixin.scss" as *;',
        },
      },
    },
  },
});
