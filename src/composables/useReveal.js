import { onMounted, onBeforeUnmount } from 'vue'
import { prefersReducedMotion } from './useReducedMotion'

export function useReveal(rootRef, { stagger = 90 } = {}) {
  let observer

  onMounted(() => {
    const root = rootRef.value
    if (!root) return
    const items = [...root.querySelectorAll('[data-reveal]')]
    if (root.hasAttribute('data-reveal')) items.unshift(root)

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'))
      return
    }

    observer = new IntersectionObserver(
      (entries) => {
        let i = 0
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.style.setProperty('--reveal-delay', `${i * stagger}ms`)
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
          i += 1
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    )
    items.forEach((el) => observer.observe(el))
  })

  onBeforeUnmount(() => observer?.disconnect())
}
