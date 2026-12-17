import { mdiLinkedin, mdiGoogle, mdiYoutube } from '@mdi/js'
import logoDuoc from '@/assets/img/logo/Logo_DuocUC.png'
import logoUc from '@/assets/img/logo/Pontificia_universidad_catolica_de_chile - puc.png'
import logoCitt from '@/assets/img/logo/citt - duoc uc.jpg'
import logoAsicom from '@/assets/img/logo/logoAsicom.png'
import imgDuoc from '@/assets/img/fondos/duoc-sede-san-bernardo.png'
import imgUc from '@/assets/img/fondos/DI-uc.png'
import imgCitt from '@/assets/img/fondos/citt-duoc-uc2.png'
import imgAsicom from '@/assets/img/fondos/asicom.png'
import imgFinnflow from '@/assets/img/fondProyect/finnflow.svg'
import imgCoursera from '@/assets/img/fondos/curso en coursera - google cloud.jpeg'

export const historia = [
  {
    id: 0,
    titulo: 'Ingenieria en Informatica',
    sub: 'Sede San Bernardo',
    fecha: 'Mar 2018',
    imagen: imgDuoc,
    logo: logoDuoc,
    logoAlt: 'Duoc UC',
    descripcion:
      'Comienzo de carrera de ingenieria en informatica, introduciendome en el aprendizaje de bases de datos relacionales, algunos lenguajes de programación de los cuales me enfoque más, conociendo y aprendiendo metodologias de trabajo.',
  },
  {
    id: 1,
    titulo: 'Practica Laboral',
    sub: 'Departamento de Informatica',
    fecha: 'Ene 2020 - Feb 2020',
    imagen: imgUc,
    logo: logoUc,
    logoAlt: 'Pontificia Universidad Católica de Chile',
    descripcion:
      'Oportunidad de practica laboral en el departamento de informatica en la Universidad Catolica, Estuve  enfocado  en  la  actualización  de componentes programados en PHP 5, a la versión de PHP 7.0, trabajé dentro del Framework de CodeIgniter 3.',
  },
  {
    id: 2,
    titulo: 'Analítica CX',
    sub: 'Sede San Bernardo (100% remoto)',
    fecha: 'Jun 2021 - Nov 2021',
    imagen: imgCitt,
    logo: logoCitt,
    logoAlt: 'CITT Duoc UC',
    descripcion:
      'Líder del equipo web, durante el ambicioso proyecto ‘Analítica CX’, implementando el desarrollo de la plataforma con tecnologías como; Vue JS, Flask (Python), HTML, JQuery (JS), CSS y utilizando la metodología SCRUM.',
    enlace: {
      url: 'https://www.linkedin.com/posts/simon-bustamante-venegas_quiero-compartir-el-orgullo-que-me-hace-sentir-activity-6877388888483090432-cy07',
      texto: 'Publicación en Linkedin',
      icono: mdiLinkedin,
    },
  },
  {
    id: 3,
    titulo: 'Egreso en Ingeniería en Informática',
    sub: 'Sede San Bernardo',
    fecha: 'Dic 2021',
    imagen: imgDuoc,
    logo: logoDuoc,
    logoAlt: 'Duoc UC',
    descripcion:
      'Finalización de carrera profesional en el instituto Duoc UC, adquiriendo habilidades tanto tecnicas como *blandas* para poner en practica, y con cierta experiencia en el desarrollo web, gracias al proyecto entre el Citt (Duoc UC) y Xentric SA.',
  },
  {
    id: 4,
    titulo: 'Desarrollador Full Stack',
    sub: 'Asicom SA',
    fecha: 'Abr 2022 - Presente',
    imagen: imgAsicom,
    logo: logoAsicom,
    logoAlt: 'Asicom',
    descripcion:
      'Desarrollo de software, enfocado en el flujo de créditos hipotecarios de entidades bancarias, basado en las tecnologías de; React, TypeScript, Django Framework y PostgreSQL. Gestionando el trabajo, aplicando Metodologías Agiles (Kanban) con el apoyo de Jira.',
  },
  {
    id: 6,
    titulo: 'FinnFlow – Itaú',
    sub: 'Asicom SA · Desarrollador Full Stack',
    fecha: '2022',
    imagen: imgFinnflow,
    logo: logoAsicom,
    logoAlt: 'Asicom',
    descripcion:
      'Implementación de FinnFlow en el banco Itaú: plataforma low code para gestionar el flujo de créditos hipotecarios, desde la evaluación comercial hasta el desembolso, desarrollando tanto el frontend (React, TypeScript) como el backend (Django, PostgreSQL).',
    enlace: {
      url: 'https://www.youtube.com/watch?v=Ko3t-novo2k',
      texto: 'Ver video de FinnFlow',
      icono: mdiYoutube,
    },
  },
  {
    id: 5,
    titulo: 'Architecting with Google Compute Engine',
    sub: 'Curso de Coursera',
    fecha: 'May 2022',
    imagen: imgCoursera,
    descripcion:
      "Exploración en la implementación de componentes, de la infraestructura del servicio de 'Google Cloud Platform', como; redes, Virtual Machines, Servicios de aplicaciones, Bases de datos, entre otros.",
    enlace: {
      url: 'https://coursera.org/verify/specialization/AWR5UJVBKANY',
      texto: 'Visualizar certificado',
      icono: mdiGoogle,
    },
  },
]
