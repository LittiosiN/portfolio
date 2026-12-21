// Fuente única de datos del CV: ../../cv.yaml (español) y ../../cv.en.yaml (inglés,
// placeholder a traducir). Este archivo solo parsea y tipa ese contenido — no edites
// los datos acá.

import { load } from 'js-yaml'
import cvEsRaw from '../../cv.yaml?raw'
import cvEnRaw from '../../cv.en.yaml?raw'
import type { Language } from '../language/language'

export interface Job {
  id: string
  title: string
  subtitle: string
  when: string
  /** Fecha normalizada (mes+año estándar) para el PDF, más amigable para ATS. */
  whenPdf: string
  blurb: string
  bullets: string[]
  /** Índices de `bullets` a incluir en el PDF (versión recortada para 1-2 páginas). */
  pdfBulletIndices: number[]
  tags: string[]
  moreDetail?: string
}

export interface EarlyItem {
  when: string
  text: string
}

export interface CvData {
  profile: {
    name: string
    role: string
    location: string
    email: string
    linkedin: string
    portfolio: string
  }
  summary: string
  jobs: Job[]
  earlyCareer: EarlyItem[]
  skills: Record<string, string[]>
  education: string[]
  aiWorkflow: {
    heading: string
    bullets: string[]
  }
  leadership: {
    heading: string
    bullets: string[]
  }
}

const CV_BY_LANGUAGE: Record<Language, CvData> = {
  es: load(cvEsRaw) as CvData,
  en: load(cvEnRaw) as CvData,
}

export function getCvData(language: Language): CvData {
  return CV_BY_LANGUAGE[language]
}
