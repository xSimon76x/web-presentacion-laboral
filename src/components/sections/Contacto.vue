<script setup>
import { reactive, ref, nextTick, computed } from 'vue'
import emailjs from '@emailjs/browser'
import { mdiSend, mdiWhatsapp, mdiMapMarker, mdiCheckCircle, mdiAlertCircle } from '@mdi/js'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import GlassCard from '@/components/ui/GlassCard.vue'
import AppButton from '@/components/ui/AppButton.vue'
import IconSvg from '@/components/ui/IconSvg.vue'
import { contacto } from '@/data/contacto'
import { validarContacto } from '@/utils/validarContacto'
import { armarEnlaceWhatsapp } from '@/utils/whatsapp'
import { useReveal } from '@/composables/useReveal'

const root = ref(null)
useReveal(root, { stagger: 120 })

const campos = reactive({ from_email: '', from_name: '', subject: '', message: '' })
const errores = ref({})
const estado = ref('idle') // idle | enviando | ok | error

const lista = [
  { id: 'from_email', tipo: 'email', autocomplete: 'email' },
  { id: 'from_name', tipo: 'text', autocomplete: 'name' },
  { id: 'subject', tipo: 'text', autocomplete: 'off' },
]

const enlaceWhatsapp = computed(() => armarEnlaceWhatsapp(contacto.whatsapp, campos))

const ordenCampos = ['from_email', 'from_name', 'subject', 'message']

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
    document.getElementById(primero)?.focus()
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
  <section id="contacto" ref="root" class="section section--alt">
    <div class="container">
      <SectionTitle numero="06" titulo="Contacto" />

      <div class="contacto">
        <GlassCard as="form" class="form" novalidate data-reveal @submit.prevent="enviar">
          <div v-for="c in lista" :key="c.id" class="campo">
            <label :for="c.id">{{ contacto.etiquetas[c.id] }}</label>
            <input
              :id="c.id"
              v-model="campos[c.id]"
              :type="c.tipo"
              :autocomplete="c.autocomplete"
              :aria-invalid="!!errores[c.id]"
              :aria-describedby="errores[c.id] ? `${c.id}-error` : undefined"
            />
            <span v-if="errores[c.id]" :id="`${c.id}-error`" class="campo__error">{{ errores[c.id] }}</span>
          </div>

          <div class="campo">
            <label for="message">{{ contacto.etiquetas.message }}</label>
            <textarea
              id="message"
              v-model="campos.message"
              rows="5"
              :aria-invalid="!!errores.message"
              :aria-describedby="errores.message ? 'message-error' : undefined"
            ></textarea>
            <span v-if="errores.message" id="message-error" class="campo__error">{{ errores.message }}</span>
          </div>

          <div class="form__pie">
            <p
              :class="['form__estado', estado === 'ok' && 'form__estado--ok', estado === 'error' && 'form__estado--error']"
              role="status"
              aria-live="polite"
            >
              <template v-if="estadoTexto">
                <IconSvg :path="estado === 'ok' ? mdiCheckCircle : mdiAlertCircle" :size="18" /> {{ estadoTexto }}
              </template>
            </p>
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
        </GlassCard>

        <GlassCard class="mapa" data-reveal>
          <iframe
            :src="contacto.mapaUrl"
            :title="`Mapa de ${contacto.ubicacion}`"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            allowfullscreen
          ></iframe>
          <p class="mapa__pie"><IconSvg :path="mdiMapMarker" :size="18" /> {{ contacto.ubicacion }}</p>
        </GlassCard>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contacto {
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: 2rem;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  padding: 2rem;
}

.campo {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.campo label {
  font-size: 0.88rem;
  font-weight: 500;
  color: var(--text-muted);
}

.campo input,
.campo textarea {
  width: 100%;
  padding: 0.8rem 1rem;
  border-radius: 12px;
  border: 1px solid var(--glass-border);
  background: rgba(7, 10, 24, 0.6);
  transition: border-color 0.2s, box-shadow 0.2s;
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
  font-size: 0.82rem;
  color: #fca5a5;
}

.form__pie {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 0.5rem;
}

.form__estado {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.9rem;
  margin-right: auto;
}

:deep(.btn-whatsapp:hover) {
  border-color: #25d366;
  color: #25d366;
}

.form__estado--ok {
  color: #6ee7b7;
}

.form__estado--error {
  color: #fca5a5;
}

.mapa {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  min-height: 420px;
}

.mapa iframe {
  flex: 1;
  width: 100%;
  border: 0;
  filter: invert(0.92) hue-rotate(180deg) brightness(0.95) contrast(0.9);
}

.mapa__pie {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 1rem 1.25rem;
  color: var(--text-muted);
  font-size: 0.9rem;
}

@media (max-width: 900px) {
  .contacto {
    grid-template-columns: 1fr;
  }

  .form {
    padding: 1.5rem;
  }
}
</style>
