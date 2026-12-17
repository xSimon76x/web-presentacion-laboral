import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { prefersReducedMotion } from './useReducedMotion'

export function totalChars(lines) {
  return lines.reduce((n, l) => n + l.length, 0)
}

export function typedLines(lines, count) {
  const out = []
  let rest = Math.max(0, count)
  for (const line of lines) {
    if (rest <= 0 && out.length) break
    out.push(line.slice(0, rest))
    rest -= line.length
  }
  return out
}

export function splitHighlight(text, word, fullLine) {
  const idx = fullLine.indexOf(word)
  if (idx < 0 || text.length <= idx) return [{ texto: text, destacado: false }]
  return [
    { texto: text.slice(0, idx), destacado: false },
    { texto: text.slice(idx, idx + word.length), destacado: true },
    { texto: text.slice(idx + word.length), destacado: false },
  ].filter((p) => p.texto)
}

export function useTypewriter(lines, { speed = 45, startDelay = 400 } = {}) {
  const total = totalChars(lines)
  const count = ref(0)
  let delay
  let timer

  onMounted(() => {
    if (prefersReducedMotion()) {
      count.value = total
      return
    }
    delay = setTimeout(() => {
      timer = setInterval(() => {
        count.value += 1
        if (count.value >= total) clearInterval(timer)
      }, speed)
    }, startDelay)
  })

  onBeforeUnmount(() => {
    clearTimeout(delay)
    clearInterval(timer)
  })

  return {
    lineas: computed(() => typedLines(lines, count.value)),
    terminado: computed(() => count.value >= total),
  }
}
