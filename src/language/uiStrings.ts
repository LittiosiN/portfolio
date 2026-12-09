// Textos fijos de interfaz (no son contenido del CV, por eso no viven en cv.yaml).
import type { Language } from './language'

export interface UiStrings {
  experience: string
  seeMoreDetail: string
  seeEarlyCareer: string
  featuredProjects: string
  techStack: string
  educationLanguages: string
  consoleCta: string
  consoleCtaButton: string
  footer: string
}

const UI_STRINGS: Record<Language, UiStrings> = {
  es: {
    experience: 'Experiencia',
    seeMoreDetail: 'ver más detalle técnico',
    seeEarlyCareer: 'ver inicios de carrera (2004 — 2015)',
    featuredProjects: 'Proyectos técnicos destacados',
    techStack: 'Stack técnico',
    educationLanguages: 'Formación & idiomas',
    consoleCta: '¿Te gusta explorar? Hay una versión navegable por línea de comandos, con el mismo contenido.',
    consoleCtaButton: '▸ entrar al modo consola',
    footer: 'construido con React + Claude Code · tema actual guardado en este navegador',
  },
  en: {
    experience: 'Experience',
    seeMoreDetail: 'see more technical detail',
    seeEarlyCareer: 'see early career (2004 — 2015)',
    featuredProjects: 'Featured technical projects',
    techStack: 'Tech stack',
    educationLanguages: 'Education & languages',
    consoleCta: 'Feeling curious? There is a command-line navigable version with the same content.',
    consoleCtaButton: '▸ enter console mode',
    footer: 'built with React + Claude Code · current theme saved in this browser',
  },
}

export function getUiStrings(language: Language): UiStrings {
  return UI_STRINGS[language]
}
