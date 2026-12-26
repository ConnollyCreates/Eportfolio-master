import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { pages, notFound } from './data/portfolio'
import { Page, Metadata } from './App'

export function render(template, path, preview) {
  const clean = path.replace(/index\.html$/, '').replace(/\/*$/, '/')
  const page = pages[clean] || notFound
  const home = clean === '/'
  const body = renderToStaticMarkup(createElement(Page, { home, page }))
  const head = renderToStaticMarkup(
    createElement(Metadata, { home, page, path: clean, noindex: preview || page === notFound }),
  )
  return template
    .replace(/<meta name="portfolio-head"\s*\/?\s*>/, () => head)
    .replace('<div id="root"></div>', () => '<div id="root">' + body + '</div>')
}
