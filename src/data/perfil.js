import { mdiLinkedin, mdiGithub, mdiWhatsapp } from '@mdi/js'
import foto from '@/assets/img/logo/imgPerfil.png'

export const perfil = {
  nombreCompleto: 'Simon Iván Bustamante Venegas',
  correo: 'simonbustamante21@gmail.com',
  ubicacion: 'Buin, Región Metropolitana',
  foto,
  saludo: '¡Hola a todos!',
  frase: ['Soy Simón,', 'desarrollador Full Stack.'],
  nombreDestacado: 'Simón',
  rol: 'Ingeniero en Informática · Asicom SA',
  tecnologiasFlotantes: ['Vue', 'React JS', 'Flask', 'MongoDB'],
  presentacion:
    'Desde que finalice con mi carrera en ingeniería en informatica, y estableciéndome en una empresa, para dar comienzo al mundo laboral, mi principal objetivo es conocer nuevas y actuales tecnologías ocupadas en el mercado, tanto así, que me permita desarrollarme, para crecer en el área profesional y personal, manteniendo mi motivación y rapidez por aprender cualquier tecnología y metodología, aportando mi apoyo y siempre dispuesto a ayudar.',
}

export const redes = [
  { nombre: 'Linkedin', url: 'https://www.linkedin.com/in/simon-bustamante-venegas', icono: mdiLinkedin },
  { nombre: 'GitHub', url: 'https://github.com/xSimon76x', icono: mdiGithub },
  {
    nombre: 'WhatsApp',
    url: `https://wa.me/56964621648?text=${encodeURIComponent('Hola Simón, vi tu portafolio y me gustaría contactarte.')}`,
    icono: mdiWhatsapp,
  },
]
