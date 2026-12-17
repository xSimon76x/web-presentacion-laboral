<script setup>
import { footer } from '@/data/footer'
import { navegacion } from '@/data/navegacion'
import { redes } from '@/data/perfil'
import IconSvg from '@/components/ui/IconSvg.vue'
</script>

<template>
  <footer class="footer">
    <div class="footer__glow" aria-hidden="true"></div>
    <div class="container footer__grid">
      <div>
        <h2 class="footer__titulo">Situación actual</h2>
        <p class="footer__texto">{{ footer.situacionActual }}</p>
      </div>

      <div>
        <h2 class="footer__titulo">Tecnologias usadas</h2>
        <ul class="footer__chips">
          <li v-for="tec in footer.tecnologiasUsadas" :key="tec">{{ tec }}</li>
        </ul>
      </div>

      <nav aria-label="Secciones">
        <h2 class="footer__titulo">Web Portafolio</h2>
        <ul class="footer__lista">
          <li v-for="item in navegacion" :key="item.id">
            <a :href="`#${item.id}`">{{ item.titulo }}</a>
          </li>
        </ul>
      </nav>

      <div>
        <h2 class="footer__titulo">Contactos</h2>
        <ul class="footer__lista">
          <li v-for="red in redes" :key="red.nombre">
            <a :href="red.url" target="_blank" rel="noopener noreferrer">
              <IconSvg :path="red.icono" :size="18" /> {{ red.nombre }}
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div class="container footer__sub">
      <p>{{ footer.copyright }} <strong>{{ footer.autor }}</strong></p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  position: relative;
  overflow: hidden;
  padding: 4.5rem 0 2rem;
  background: #05070f;
  border-top: 1px solid var(--glass-border);
}

.footer__glow {
  position: absolute;
  left: 50%;
  top: -160px;
  width: 640px;
  height: 260px;
  transform: translateX(-50%);
  border-radius: 50%;
  background: radial-gradient(closest-side, rgba(139, 92, 246, 0.35), transparent);
  filter: blur(30px);
  pointer-events: none;
}

.footer__grid {
  position: relative;
  display: grid;
  grid-template-columns: 1.6fr 1fr 1fr 1fr;
  gap: 2.5rem;
}

.footer__titulo {
  font-size: 1.05rem;
  margin-bottom: 1rem;
}

.footer__texto {
  font-size: 0.9rem;
  color: var(--text-muted);
  text-align: justify;
  hyphens: auto;
}

@media (max-width: 600px) {
  .footer__texto {
    text-align: left;
  }
}

.footer__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.footer__chips li {
  padding: 0.35rem 0.85rem;
  border-radius: 999px;
  font-size: 0.85rem;
  color: var(--cyan);
  background: rgba(34, 211, 238, 0.1);
  border: 1px solid rgba(34, 211, 238, 0.3);
}

.footer__lista {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.footer__lista a {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  color: var(--text-muted);
  font-size: 0.92rem;
  transition: color 0.2s, transform 0.2s;
}

.footer__lista a:hover {
  color: var(--text);
  transform: translateX(3px);
}

.footer__sub {
  position: relative;
  margin-top: 3rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--glass-border);
  text-align: center;
  font-size: 0.88rem;
  color: var(--text-muted);
}

.footer__sub strong {
  color: var(--text);
}

@media (max-width: 900px) {
  .footer__grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 560px) {
  .footer__grid {
    grid-template-columns: 1fr;
  }
}
</style>
