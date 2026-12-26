import './base.css'
import './index.css'
import { enhance } from './interactive'

document.documentElement.classList.add('js')
const menu = document.querySelector('.mobile-menu')
if (menu) {
  document.addEventListener('click', (event) => {
    if (!menu.contains(event.target) || event.target.closest('a')) menu.open = false
  })
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false
      menu.querySelector('summary').focus()
    }
  })
  menu.addEventListener('focusout', (event) => {
    if (event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false
  })
}

for (const button of document.querySelectorAll('[data-copy]')) {
  let reset
  button.addEventListener('click', async () => {
    const target = button.querySelector('[role="status"]')
    clearTimeout(reset)
    try {
      await navigator.clipboard.writeText(button.dataset.copy)
      target.textContent = 'Copied'
    } catch {
      const selection = window.getSelection()
      const range = document.createRange()
      range.selectNodeContents(button.parentElement.querySelector('a'))
      selection.removeAllRanges()
      selection.addRange(range)
      target.textContent = 'Selected — copy manually'
    }
    reset = setTimeout(() => {
      target.textContent = ''
    }, 2200)
  })
}
enhance()

if (import.meta.env.PROD && ['gabeconnolly.me', 'www.gabeconnolly.me'].includes(location.hostname)) {
  import('@vercel/speed-insights').then(({ injectSpeedInsights }) => injectSpeedInsights())
}
