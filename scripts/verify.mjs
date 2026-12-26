import assert from 'node:assert/strict'
import { readFileSync, existsSync, readdirSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { join } from 'node:path'
import { site, pages } from '../src/data/portfolio.js'

const routes = Object.keys(pages)
const sitemap = readFileSync('dist/sitemap.xml', 'utf8')
const titles = new Set()
const descriptions = new Set()
assert.equal((sitemap.match(/<loc>/g) || []).length, routes.length)
const robots = readFileSync('dist/robots.txt', 'utf8')
const preview = process.env.VERCEL_ENV === 'preview'
assert.equal(robots.includes('Sitemap: ' + site.url + '/sitemap.xml'), !preview)
assert(robots.includes('Allow: /'))
for (const asset of [
  'social.jpg',
  'touch.png',
  'mark.svg',
  'media/head.webp',
  'fonts/display.woff2',
  'fonts/extra.woff2',
  'fonts/body.woff2',
])
  assert(existsSync(join('dist', asset)), 'Missing ' + asset)
for (const path of routes) {
  const html = readFileSync(join('dist', path, 'index.html'), 'utf8')
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, path + ' needs one primary heading')
  assert.equal((html.match(/<main[ >]/g) || []).length, 1, path + ' needs one main landmark')
  const title = html.match(/<title>(.*?)<\/title>/)?.[1]
  assert(title && !titles.has(title), 'Unique title for ' + path)
  titles.add(title)
  assert(html.includes('rel="canonical" href="' + site.url + path + '"'))
  assert(html.includes('name="description"') && html.includes('property="og:image"'))
  assert.equal(html.includes('noindex'), preview)
  assert(sitemap.includes('<loc>' + site.url + path + '</loc>'))
  const schema = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/)[1])
  assert.equal(schema.url, site.url + path)
  assert.equal(
    schema['@type'],
    path === '/' ? 'ProfilePage' : path === '/resume/' ? 'WebPage' : 'TechArticle',
  )
  const person = schema.author || schema.mainEntity
  assert.equal(person['@type'], 'Person')
  assert.equal(person.name, site.name)
  assert.deepEqual(person.sameAs, [site.github, site.linkedin])
  assert.equal(schema.name, pages[path].title)
  assert.equal(schema.description, pages[path].description)
  assert(!descriptions.has(schema.description), 'Duplicate description on ' + path)
  descriptions.add(schema.description)
  assert(html.includes('property="og:url" content="' + site.url + path + '"'))
  assert(html.includes('property="og:image" content="' + site.url + '/social.jpg"'))
  for (const [, image] of html.matchAll(/<img ([^>]+)>/g)) {
    for (const attr of ['alt', 'width', 'height'])
      assert(image.includes(attr + '="'), 'Missing ' + attr + ' on ' + path)
  }
  for (const [, srcset] of html.matchAll(/srcSet="([^"]+)"/gi)) {
    for (const candidate of srcset.split(','))
      assert(existsSync(join('dist', candidate.trim().split(' ')[0])), 'Missing candidate ' + candidate)
  }
  assert(html.includes(site.name) && html.includes('mailto:' + site.email))
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])
  assert.equal(new Set(ids).size, ids.length, 'Unique identifiers on ' + path)
  for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"]*|#[^"]*)"/g)) {
    const [resource, anchor] = url.split('#')
    if (!resource || routes.includes(resource)) {
      const page = resource ? readFileSync(join('dist', resource, 'index.html'), 'utf8') : html
      if (anchor) assert(page.includes('id="' + anchor + '"'), path + ' broken anchor ' + url)
    } else {
      assert(existsSync(join('dist', resource)), path + ' missing ' + resource)
    }
  }
}
const home = readFileSync('dist/index.html', 'utf8')
for (const keyword of [
  'May 2027',
  'Wells Fargo',
  'OneEthos',
  'Salt32',
  'StackRoast',
  '15 paying',
  '50–65%',
  'internal test',
  'Knight Hacks',
  'USO',
  'MemorAI',
  'University of Central Florida',
]) {
  assert(home.includes(keyword), 'Missing HTML content: ' + keyword)
}
assert(readFileSync(join('dist', site.pdf)).toString('ascii', 0, 5) === '%PDF-')
assert(readFileSync('dist/404.html', 'utf8').includes('noindex'))
for (const [ext, limit] of [
  ['css', 10240],
  ['js', 10240],
]) {
  const sources = readdirSync('dist/assets').filter((file) => file.endsWith('.' + ext))
  const size = sources.reduce((n, file) => n + gzipSync(readFileSync('dist/assets/' + file)).length, 0)
  assert(size && size <= limit, ext + ' total compressed size ' + size + ' bytes')
  console.log(ext.toUpperCase(), size, 'gzip bytes')
}
console.log('Static content, navigation, metadata and assets passed for ' + routes.length + ' routes.')
