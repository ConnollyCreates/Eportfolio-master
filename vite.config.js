import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// In development use the very same server renderer as the production build.
// No JavaScript is required for navigating the site or reading a case study.
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'portfolio-preview',
      apply: 'serve',
      async transformIndexHtml(html, { server, originalUrl, path }) {
        const { render } = await server.ssrLoadModule('/src/render.js')
        return render(html, (originalUrl || path).split('?')[0], false)
      },
    },
  ],
  publicDir: 'static',
  build: { assetsInlineLimit: 0 },
})
