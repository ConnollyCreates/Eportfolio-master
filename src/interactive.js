const photos = [
  ['speak', 'Wells Fargo · Charlotte, NC', 'Gabriel presenting at Wells Fargo in Charlotte'],
  ['lift', 'Strongman · Deadlift', 'Gabriel deadlifting at a strongman competition'],
  ['team', 'Theta Chi · Cincinnati, OH', 'Gabriel with fellow Theta Chi students in Cincinnati'],
]

export function enhance() {
  const frame = document.querySelector('.field-photo')
  if (!frame) return
  let current = 0
  function move(direction) {
    current = (current + direction + photos.length) % photos.length
    const [file, caption, alt] = photos[current]
    const image = frame.querySelector('[data-shot]')
    image.alt = alt
    image.srcset = (file === 'speak' ? [480, 660, 900, 1350] : [480, 660, 900])
      .map((w) => '/media/' + file + '-' + w + '.webp ' + w + 'w')
      .join(', ')
    image.src = '/media/' + file + '-900.webp'
    frame.dataset.photo = file
    frame.querySelector('[data-number]').textContent = '0' + (current + 1) + ' / 03'
    frame.querySelector('[data-caption]').textContent = caption
  }
  for (const button of frame.querySelectorAll('[data-slide]')) {
    button.addEventListener('click', () => move(Number(button.dataset.slide)))
  }
  frame.addEventListener('keydown', (event) => {
    if (['ArrowRight', 'ArrowLeft'].includes(event.key)) {
      event.preventDefault()
      move(event.key === 'ArrowRight' ? 1 : -1)
    }
  })
  let start
  frame.addEventListener(
    'touchstart',
    (event) => {
      start = event.touches.length === 1 ? event.touches[0] : null
    },
    { passive: true },
  )
  frame.addEventListener('touchend', (event) => {
    if (!start) return
    const dx = event.changedTouches[0].clientX - start.clientX
    const dy = event.changedTouches[0].clientY - start.clientY
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) move(dx < 0 ? 1 : -1)
    start = null
  })
}
