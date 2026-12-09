// "Filesystem" simulado del modo consola. Deriva su contenido de ./cv.ts
// para no duplicar los datos del CV — solo agrega el formato/resaltado tipo terminal.
// Los comandos y labels del intérprete quedan en español siempre; solo el
// contenido de los archivos cambia según el idioma activo.

import { getCvData, type CvData, type Job } from './cv'
import type { Language } from '../language/language'

function jobToConsole(job: Job): string {
  const bullets = job.bullets.map((b) => `  <span class="ok">▸</span> ${b}`).join('\n')
  const tags = job.tags.map((t) => `<span class="tag">${t}</span>`).join('')
  return (
    `<span class="h2">## ${job.title} — ${job.subtitle}</span>  <span class="dim">${job.when}</span>\n` +
    `${job.blurb}\n${bullets}\n  tags: ${tags}`
  )
}

export function buildFS(language: Language): Record<string, string> {
  const { profile, jobs, earlyCareer, education, aiWorkflow, leadership }: CvData = getCvData(language)

  return {
    'whoami.txt':
      `${profile.name}\n${profile.role}\n20+ años programando. ${profile.location.split('·')[0].trim()}.`,

    'experiencia.md':
      `<span class="h1"># Experiencia</span>\n\n` +
      jobs.map(jobToConsole).join('\n\n') +
      `\n\n<span class="dim">ver también:</span> <span class="ok">cat experiencia-temprana.md</span>\n` +
      `<span class="dim">ver proyectos:</span> <span class="ok">ls proyectos/</span>`,

    'experiencia-temprana.md':
      `<span class="h1"># Inicios de carrera (2004—2015)</span>\n\n` +
      earlyCareer.map((item) => `<span class="dim">${item.when}</span>  ${item.text}`).join('\n'),

    'formacion.md':
      `<span class="h1"># Formación</span>\n\n` +
      education.map((item) => `<span class="ok">▸</span> ${item}`).join('\n'),

    'ia-workflow.md':
      `<span class="h1"># ${aiWorkflow.heading}</span>\n\n` +
      aiWorkflow.bullets.map((b) => `  <span class="ok">▸</span> ${b}`).join('\n') +
      `\n\n<span class="dim">Esta página es, en sí misma, una muestra de ese flujo.</span>`,

    'liderazgo.md':
      `<span class="h1"># ${leadership.heading}</span>\n\n` +
      leadership.bullets.map((b) => `  <span class="ok">▸</span> ${b}`).join('\n'),

    'contacto.txt': `email    ${profile.email}\nlinkedin ${profile.linkedin.replace('https://', '')}\nubicación ${profile.location.split('·')[0].trim()}`,
  }
}

export function buildProyectos(language: Language): Record<string, string> {
  const { projects } = getCvData(language)

  return Object.fromEntries(
    projects.map((p) => {
      const checks = p.checks.map((c) => `  <span class="ok">✓</span> ${c}`).join('\n')
      const note = p.note ? `\n  <span class="dim">(${p.note})</span>` : ''
      return [p.id, `<span class="h2">${p.name}</span> <span class="dim">— ${p.subtitle}</span>\n${checks}${note}`]
    }),
  )
}
