import { onMounted, onBeforeUnmount } from 'vue'
import { prefersReducedMotion, hasFinePointer } from './useReducedMotion'

export function useCursorGlow(areaRef) {
  let el

  const move = (e) => {
    const r = el.getBoundingClientRect()
    el.style.setProperty('--gx', `${e.clientX - r.left}px`)
    el.style.setProperty('--gy', `${e.clientY - r.top}px`)
  }

  onMounted(() => {
    el = areaRef.value
    if (!el || prefersReducedMotion() || !hasFinePointer()) return
    el.classList.add('glow-on')
    el.addEventListener('pointermove', move)
  })

  onBeforeUnmount(() => el?.removeEventListener('pointermove', move))
}
