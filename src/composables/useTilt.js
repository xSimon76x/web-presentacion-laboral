import { onMounted, onBeforeUnmount } from 'vue'
import { prefersReducedMotion, hasFinePointer } from './useReducedMotion'

export function useTilt(elRef, { max = 10 } = {}) {
  let el

  const move = (e) => {
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--ry', `${(x * max * 2).toFixed(2)}deg`)
    el.style.setProperty('--rx', `${(-y * max * 2).toFixed(2)}deg`)
  }

  const leave = () => {
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
  }

  onMounted(() => {
    el = elRef.value
    if (!el || prefersReducedMotion() || !hasFinePointer()) return
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
  })

  onBeforeUnmount(() => {
    el?.removeEventListener('pointermove', move)
    el?.removeEventListener('pointerleave', leave)
  })
}
