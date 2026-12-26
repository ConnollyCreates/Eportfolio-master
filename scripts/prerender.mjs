import { createServer } from 'vite'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { join } from 'node:path'
import { site, pages } from '../src/data/portfolio.js'

const template = await readFile('dist/index.html', 'utf8')
const preview = process.env.VERCEL_ENV === 'preview'
const vite = await createServer({
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
  optimizeDeps: { noDiscovery: true },
  appType: 'custom',
  configFile: false,
  publicDir: false,
  esbuild: { jsx: 'automatic' },
})
try {
  const { render } = await vite.ssrLoadModule('/src/render.js')
  for (const route of [...Object.keys(pages), '/404/']) {
    const output = route === '/404/' ? 'dist/404.html' : join('dist', route, 'index.html')
    if (route !== '/404/') await mkdir(join('dist', route), { recursive: true })
    const html = render(template, route, preview)
    await writeFile(output, html)
  }
} finally {
  await vite.close()
}
const urls = Object.keys(pages)
  .map((path) => '  <url><loc>' + site.url + path + '</loc></url>')
  .join('\n')
await writeFile(
  'dist/sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls +
    '\n</urlset>\n',
)
await writeFile(
  'dist/robots.txt',
  'User-agent: *\nAllow: /\n' + (preview ? '' : 'Sitemap: ' + site.url + '/sitemap.xml\n'),
)
console.log(
  'Generated ' +
    Object.keys(pages).length +
    ' static pages, 404 and sitemap' +
    (preview ? ' (preview, noindex)' : ''),
)
