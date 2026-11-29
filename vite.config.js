import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The study guide is plain HTML in public/guide. This sends /guide to its first
// page on your computer; vercel.json does the same on the live site.
function guideRoute() {
  const redirect = (server) => {
    server.middlewares.use((request, response, next) => {
      if (!/^\/guide\/?(\?.*)?$/.test(request.url)) return next()
      response.writeHead(302, { Location: '/guide/index.html' })
      response.end()
    })
  }
  return { name: 'guide-route', configureServer: redirect, configurePreviewServer: redirect }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), guideRoute()],
})
