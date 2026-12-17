import { ref, onMounted, onBeforeUnmount } from 'vue'

// Media query reactiva: devuelve un ref que se actualiza cuando la condición cambia.
export function useMedia(query) {
  const lista = window.matchMedia(query)
  const coincide = ref(lista.matches)
  const actualizar = (e) => {
    coincide.value = e.matches
  }
  onMounted(() => lista.addEventListener('change', actualizar))
  onBeforeUnmount(() => lista.removeEventListener('change', actualizar))
  return coincide
}
