import { trace } from './components/model'

export function enhance() {
  const demo = document.querySelector('[data-demo]')
  if (!demo) return
  const buttons = demo.querySelectorAll('button[data-mode]')
  const update = (mode) => {
    const state = trace(mode)
    demo.dataset.demo = mode
    for (const button of buttons)
      button.setAttribute('aria-pressed', String(button.dataset.mode === mode))
    const summary = demo.querySelector('[data-output]')
    summary.textContent = state.results + '/' + state.total + ' · ' + state.status
    demo.querySelector('[data-message]').textContent = state.message
    demo.querySelector('[data-deliveries]').textContent = state.deliveries + ' deliveries'
    const label = demo.querySelector('[data-diagram-label]')
    label.textContent = 'Salt32 scan model. ' + state.message + ' ' + summary.textContent
    for (const step of demo.querySelectorAll('[data-worker]')) {
      const id = step.dataset.worker
      step.dataset.state = state.steps.filter((row) => row[0] === id).at(-1)[1]
    }
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      for (const flow of demo.querySelectorAll('.packet')) {
        flow.animate([{ strokeDashoffset: 0 }, { strokeDashoffset: -190 }], {
          duration: 1200,
          iterations: 2,
        })
      }
    }
  }
  for (const btn of buttons) btn.addEventListener('click', () => update(btn.dataset.mode))
}
