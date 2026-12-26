// The headline, photographs, work and disclosures use native HTML.
// Keep the auxiliary control optional and respect the OS motion setting.
export function enhance() {
  const cover = document.querySelector('.cover')
  if (!cover || !('IntersectionObserver' in window)) return
  const bar = document.createElement('a')
  bar.href = '#root'
  bar.className = 'jump'
  bar.setAttribute('aria-label', 'Back to top')
  bar.textContent = '↑'
  bar.hidden = true
  document.querySelector('main').append(bar)
  const observer = new IntersectionObserver(([entry]) => {
    bar.hidden = entry.isIntersecting
  })
  observer.observe(cover)
}
