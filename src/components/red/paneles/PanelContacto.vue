<script setup>
import { reactive, ref, computed, nextTick } from 'vue'
import emailjs from '@emailjs/browser'
import { mdiSend, mdiWhatsapp, mdiMapMarker, mdiCheckCircle, mdiAlertCircle } from '@mdi/js'
import AppButton from '@/components/ui/AppButton.vue'
import IconSvg from '@/components/ui/IconSvg.vue'
import { contacto } from '@/data/contacto'
import { validarContacto } from '@/utils/validarContacto'
import { armarEnlaceWhatsapp } from '@/utils/whatsapp'

const props = defineProps({
  nodo: { type: Object, required: true },
  grafo: { type: Object, required: true },
  nivel: { type: Number, default: 2 },
  tituloId: { type: String, default: 'panel-titulo' },
  interactivo: { type: Boolean, default: true },
  conTitulo: { type: Boolean, default: true },
})
defineEmits(['activar'])

const campos = reactive({ from_email: '', from_name: '', subject: '', message: '' })
const errores = ref({})
const estado = ref('idle') // idle | enviando | ok | error
const ordenCampos = ['from_email', 'from_name', 'subject', 'message']
const lista = [
  { id: 'from_email', tipo: 'email', autocomplete: 'email' },
  { id: 'from_name', tipo: 'text', autocomplete: 'name' },
  { id: 'subject', tipo: 'text', autocomplete: 'off' },
]
const idCampo = (id) => `${props.tituloId}-${id}`

const enlaceWhatsapp = computed(() => armarEnlaceWhatsapp(contacto.whatsapp, campos))
const estadoTexto = computed(() => {
  if (estado.value === 'ok') return contacto.mensajes.ok
  if (estado.value === 'error') return contacto.mensajes.error
  return ''
})

async function enviar() {
  if (estado.value === 'enviando') return
  estado.value = 'idle'
  errores.value = validarContacto(campos)
  const primero = ordenCampos.find((id) => errores.value[id])
  if (primero) {
    await nextTick()
    document.getElementById(idCampo(primero))?.focus()
    return
  }
  estado.value = 'enviando'
  try {
    await emailjs.send(
      contacto.emailjs.serviceId,
      contacto.emailjs.templateId,
      { ...campos },
      { publicKey: contacto.emailjs.publicKey },
    )
    estado.value = 'ok'
    Object.assign(campos, { from_email: '', from_name: '', subject: '', message: '' })
  } catch (err) {
    console.error('EmailJS:', err)
    estado.value = 'error'
  }
}
</script>

<template>
  <div class="pn">
    <component :is="`h${nivel}`" v-if="conTitulo" :id="tituloId" class="pn-titulo">Contacto</component>

    <form class="form" novalidate @submit.prevent="enviar">
      <div v-for="c in lista" :key="c.id" class="campo">
        <label :for="idCampo(c.id)">{{ contacto.etiquetas[c.id] }}</label>
        <input
          :id="idCampo(c.id)"
          v-model="campos[c.id]"
          :type="c.tipo"
          :autocomplete="c.autocomplete"
          :aria-invalid="!!errores[c.id]"
          :aria-describedby="errores[c.id] ? `${idCampo(c.id)}-error` : undefined"
        />
        <span v-if="errores[c.id]" :id="`${idCampo(c.id)}-error`" class="campo__error">{{ errores[c.id] }}</span>
      </div>

      <div class="campo">
        <label :for="idCampo('message')">{{ contacto.etiquetas.message }}</label>
        <textarea
          :id="idCampo('message')"
          v-model="campos.message"
          rows="4"
          :aria-invalid="!!errores.message"
          :aria-describedby="errores.message ? `${idCampo('message')}-error` : undefined"
        ></textarea>
        <span v-if="errores.message" :id="`${idCampo('message')}-error`" class="campo__error">{{ errores.message }}</span>
      </div>

      <p
        :class="['form__estado', estado === 'ok' && 'form__estado--ok', estado === 'error' && 'form__estado--error']"
        role="status"
        aria-live="polite"
      >
        <template v-if="estadoTexto">
          <IconSvg :path="estado === 'ok' ? mdiCheckCircle : mdiAlertCircle" :size="18" /> {{ estadoTexto }}
        </template>
      </p>

      <div class="form__pie">
        <AppButton
          :href="enlaceWhatsapp"
          variant="secondary"
          external
          class="btn-whatsapp"
          aria-label="Escríbeme por WhatsApp (se abre en una pestaña nueva)"
        >
          <IconSvg :path="mdiWhatsapp" :size="18" /> WhatsApp
        </AppButton>
        <AppButton type="submit" :disabled="estado === 'enviando'">
          {{ estado === 'enviando' ? 'Enviando…' : 'Enviar' }}
          <IconSvg v-if="estado !== 'enviando'" :path="mdiSend" :size="18" />
        </AppButton>
      </div>
    </form>

    <div class="mapa">
      <iframe
        :src="contacto.mapaUrl"
        :title="`Mapa de ${contacto.ubicacion}`"
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
        allowfullscreen
      ></iframe>
      <p class="mapa__pie"><IconSvg :path="mdiMapMarker" :size="18" /> {{ contacto.ubicacion }}</p>
    </div>
  </div>
</template>

<style scoped>
.form {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.campo {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.campo label {
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--text-muted);
}

.campo input,
.campo textarea {
  width: 100%;
  padding: 0.7rem 0.9rem;
  border-radius: 12px;
  border: 1px solid var(--glass-border);
  background: rgba(5, 3, 15, 0.6);
  resize: vertical;
}

.campo input:focus,
.campo textarea:focus {
  outline: none;
  border-color: var(--cyan);
  box-shadow: 0 0 0 3px rgba(34, 211, 238, 0.2);
}

.campo [aria-invalid='true'] {
  border-color: #f87171;
}

.campo__error {
  font-size: 0.8rem;
  color: #fca5a5;
}

.form__estado {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.88rem;
  min-height: 1.2em;
}

.form__estado--ok {
  color: #6ee7b7;
}

.form__estado--error {
  color: #fca5a5;
}

.form__pie {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 0.6rem;
}

:deep(.btn-whatsapp:hover) {
  border-color: #25d366;
  color: #25d366;
}

.mapa {
  overflow: hidden;
  border-radius: 12px;
  border: 1px solid var(--glass-border);
}

.mapa iframe {
  display: block;
  width: 100%;
  height: 200px;
  border: 0;
  filter: invert(0.92) hue-rotate(180deg) brightness(0.95) contrast(0.9);
}

.mapa__pie {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.6rem 0.9rem;
  font-size: 0.85rem;
  color: var(--text-muted);
}
</style>
