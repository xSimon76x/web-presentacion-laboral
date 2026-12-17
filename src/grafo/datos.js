import { navegacion } from '@/data/navegacion'
import { perfil } from '@/data/perfil'
import { conocimientos } from '@/data/conocimientos'
import { historia } from '@/data/historia'
import { proyectos } from '@/data/proyectos'
import { intereses } from '@/data/intereses'
import { construirGrafo } from './construirGrafo'

export const grafo = construirGrafo({ navegacion, perfil, conocimientos, historia, proyectos, intereses })
