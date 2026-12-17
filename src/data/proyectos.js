import { logos } from './logos'
import imgXentric from '@/assets/img/fondProyect/xentric1.png'
import imgRick from '@/assets/img/fondProyect/rickandmorty.png'
import imgJuego from '@/assets/img/fondProyect/JuegoBasico.png'
import imgClima from '@/assets/img/fondProyect/web-clima.png'
import imgFinnflow from '@/assets/img/fondProyect/finnflow.svg'
import imgPokemon from '@/assets/img/fondProyect/pokemon.png'

export const proyectosIntro =
  'Aqui se veran algunos de los proyectos, en donde por un lado he desarrollado, y otros de los cuales he participado.'

export const avisoConfidencial =
  'Por razones de confidencialidad no es posible navegar en la plataforma web libremente'

export const proyectos = [
  {
    id: 6,
    titulo: 'FinnFlow – Itaú',
    imagen: imgFinnflow,
    descripcion:
      'Desarrollador full stack en la implementación de FinnFlow para el banco Itaú, plataforma low code de Asicom que gestiona el flujo completo de los créditos hipotecarios: desde la evaluación comercial y la originación, hasta la tasación, la escrituración, el desembolso y el alzamiento. Permite configurar etapas, eventos y formularios de cada flujo, y controlar los tiempos de cada solicitud para evitar atascos.',
    tecnologias: [
      { nombre: 'React JS', logo: logos.react },
      { nombre: 'TypeScript', logo: logos.typescript },
      { nombre: 'Django', logo: logos.django },
      { nombre: 'PostgreSQL', logo: logos.postgresql },
    ],
    accion: { tipo: 'confidencial' },
  },
  {
    id: 1,
    titulo: 'Analítica CX',
    imagen: imgXentric,
    descripcion:
      'Participación en el proyecto enfocado en la creacion de una plataforma web, con el fin de visualizar, apoyar y mejorar el rendimiento de los agentes de ciertos call center. Entre ello usando la libreria ChartJS para mostrar los diversos KPI, y utilizando herramientas como python, flask, Html5, js y css.',
    tecnologias: [
      { nombre: 'Flask', logo: logos.flask },
      { nombre: 'MongoDB', logo: logos.mongodb },
      { nombre: 'Bootstrap', logo: logos.bootstrap },
      { nombre: 'JavaScript', logo: logos.js },
    ],
    accion: { tipo: 'confidencial' },
  },
  {
    id: 2,
    titulo: "Aplicación de 'Rick and Morty'",
    imagen: imgRick,
    descripcion:
      "Plataforma web realizada en base al aprendizaje del consumo de una API externa (The Rick and Morty API), esto realizado en el framework de Vue js 2.0, utilizando de Vuex la libreria 'createStore' para agregar los states, mutations y las actions, en el desarrollo del mismo.",
    tecnologias: [
      { nombre: 'Vue', logo: logos.vue },
      { nombre: 'JavaScript', logo: logos.js },
    ],
    accion: { tipo: 'sitio', url: 'https://web-rick-and-morty.netlify.app' },
  },
  {
    id: 3,
    titulo: 'Juego basico con JS',
    imagen: imgJuego,
    descripcion:
      'Un juego realizado en el framework de Phaser, el cual su desarrollo esta basado en HTML5 y Javascript. Para esto, estuve siguiendo un curso en udemy, el cual me ayudo a aprender y realizar este proyecto. Para comenzar a probarlo, puede visitar el sitio.',
    tecnologias: [
      { nombre: 'Phaser', logo: logos.phaser },
      { nombre: 'JavaScript', logo: logos.js },
    ],
    accion: { tipo: 'sitio', url: 'https://atlantisjs.netlify.app' },
  },
  {
    id: 4,
    titulo: 'Web del clima',
    imagen: imgClima,
    descripcion:
      "Un desarrollo en base a un mock up que entrego la web de devchallenges.io, junto con la api de 'metaweather' que se uso. Dicha aplicacion web, esta desarrollada en React JS, en donde estuve aprendiendo sobre Hooks, props, router dom, entre otros vistos en un curso en udemy. Solo ejecución local.",
    tecnologias: [
      { nombre: 'React JS', logo: logos.react },
      { nombre: 'Bulma Css', logo: logos.bulma },
      { nombre: 'JavaScript', logo: logos.js },
    ],
    accion: { tipo: 'repositorio', url: 'https://github.com/xSimon76x/app-clima-localizacion.git' },
  },
  {
    id: 5,
    titulo: 'Aplicación de Pokemon',
    imagen: imgPokemon,
    descripcion:
      'Una aplicación web que busca visualizar una lista de Pokémon, para generar una cierta cantidad de funciones respecto a esto, que desembocarían en ver su detalle al cliquear en su tarjeta. Dicho desarrollo se basó en la Api llamada “PokeAPI”, que fue consumida en el ambiente de React JS.',
    tecnologias: [
      { nombre: 'React JS', logo: logos.react },
      { nombre: 'Bootstrap', logo: logos.bootstrap },
      { nombre: 'JavaScript', logo: logos.js },
    ],
    accion: { tipo: 'sitio', url: 'https://app-web-pokemon.netlify.app' },
  },
]
