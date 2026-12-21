// Genera un PDF de CV clásico (A4, 1-2 páginas, texto plano amigable para ATS)
// a partir de cv.yaml / cv.en.yaml. No depende de Vite ni del bundle web —
// corre standalone con Node (ver npm run pdf / npm run pdf:en).
//
// Uso: node scripts/generate-pdf.mjs [es|en]

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { load } from 'js-yaml'
import puppeteer from 'puppeteer'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, '..')

const lang = process.argv[2] === 'en' ? 'en' : 'es'
const yamlPath = join(root, lang === 'en' ? 'cv.en.yaml' : 'cv.yaml')
const outPath = join(root, 'public', lang === 'en' ? 'cv-joaquin-abelleira-en.pdf' : 'cv-joaquin-abelleira.pdf')

const cv = load(readFileSync(yamlPath, 'utf-8'))

const L = lang === 'en'
  ? {
      experience: 'Experience',
      earlyCareer: 'Earlier career (2004—2015)',
      techStack: 'Tech stack',
      education: 'Education & languages',
      summaryHeading: 'Summary',
    }
  : {
      experience: 'Experiencia',
      earlyCareer: 'Inicios de carrera (2004—2015)',
      techStack: 'Stack técnico',
      education: 'Formación & idiomas',
      summaryHeading: 'Resumen',
    }

function escapeAttr(s) {
  return String(s).replace(/"/g, '&quot;')
}

function jobHtml(job) {
  const bullets = job.pdfBulletIndices.map((i) => job.bullets[i]).filter(Boolean)
  return `
    <div class="job">
      <div class="job-head">
        <div class="job-title-line">
          <span class="job-title">${job.title}</span>
          <span class="job-subtitle"> — ${job.subtitle}</span>
        </div>
        <div class="job-when">${job.whenPdf}</div>
      </div>
      <div class="job-blurb">${job.blurb.trim()}</div>
      <ul class="job-bullets">
        ${bullets.map((b) => `<li>${b}</li>`).join('\n        ')}
      </ul>
      <div class="job-tags">${job.tags.join(' · ')}</div>
    </div>
  `
}

function earlyCareerHtml(items) {
  const line = items.map((item) => `${item.when}: ${item.text.split(' — ')[0]}`).join(' · ')
  return `<div class="early-career">${line}</div>`
}

function skillsHtml(skills) {
  return Object.entries(skills)
    .map(([group, items]) => `<div class="skill-row"><span class="skill-group">${group}:</span> ${items.join(', ')}</div>`)
    .join('\n')
}

const html = `
<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8" />
<title>${escapeAttr(cv.profile.name)}</title>
<style>
  @page { size: A4; margin: 13mm 16mm; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif;
    font-size: 9.6pt;
    line-height: 1.32;
    color: #1a1a1a;
  }
  h1 { font-size: 17pt; margin: 0 0 2px; font-weight: 700; }
  .role { font-size: 10pt; color: #333; margin-bottom: 2px; }
  .contact { font-size: 8.6pt; color: #444; margin-bottom: 7px; }
  .contact a { color: #444; text-decoration: none; }
  .summary {
    font-size: 9.3pt; margin-bottom: 8px; color: #222;
  }
  .summary b { font-weight: 700; }
  h2 {
    font-size: 9.8pt; text-transform: uppercase; letter-spacing: 0.06em;
    border-bottom: 1px solid #ccc; padding-bottom: 2px; margin: 9px 0 5px;
    color: #111;
  }
  .job { margin-bottom: 6px; break-inside: avoid; }
  .job-head { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; }
  .job-title-line { font-size: 9.8pt; }
  .job-title { font-weight: 700; }
  .job-subtitle { color: #333; }
  .job-when { font-size: 8.4pt; color: #555; white-space: nowrap; }
  .job-blurb { font-size: 8.7pt; color: #444; margin: 1px 0 2px; }
  .job-bullets { margin: 0 0 2px; padding-left: 14px; }
  .job-bullets li { margin-bottom: 1px; }
  .job-bullets b { font-weight: 700; }
  .job-tags { font-size: 8pt; color: #666; }
  .early-career { font-size: 8.7pt; color: #333; margin-bottom: 2px; }
  .skill-row { font-size: 8.9pt; margin-bottom: 1.5px; }
  .skill-group { font-weight: 700; }
  .edu-item { font-size: 8.9pt; margin-bottom: 1.5px; }
</style>
</head>
<body>
  <h1>${cv.profile.name}</h1>
  <div class="role">${cv.profile.role}</div>
  <div class="contact">
    ${cv.profile.location} ·
    <a href="mailto:${cv.profile.email}">${cv.profile.email}</a> ·
    <a href="${cv.profile.linkedin}">${cv.profile.linkedin.replace('https://', '')}</a> ·
    <a href="${cv.profile.portfolio}">${cv.profile.portfolio.replace('https://', '').replace(/\/$/, '')}</a>
  </div>

  <div class="summary">${cv.summary.trim()}</div>

  <h2>${L.experience}</h2>
  ${cv.jobs.map(jobHtml).join('\n')}
  ${earlyCareerHtml(cv.earlyCareer)}

  <h2>${L.techStack}</h2>
  ${skillsHtml(cv.skills)}

  <h2>${L.education}</h2>
  ${cv.education.map((e) => `<div class="edu-item">${e}</div>`).join('\n')}
</body>
</html>
`

mkdirSync(join(root, 'public'), { recursive: true })

// --no-sandbox es necesario en CI (GitHub Actions / contenedores sin permisos de
// user-namespace para el sandbox de Chrome). Es seguro acá porque el HTML que
// renderizamos es generado por nosotros mismos a partir de cv.yaml, nunca contenido
// de terceros no confiable.
const browser = await puppeteer.launch({
  headless: true,
  args: ['--no-sandbox', '--disable-setuid-sandbox'],
})
const page = await browser.newPage()
await page.setContent(html, { waitUntil: 'networkidle0' })
await page.pdf({
  path: outPath,
  format: 'A4',
  printBackground: true,
  margin: { top: '16mm', bottom: '16mm', left: '18mm', right: '18mm' },
})
await browser.close()

console.log(`PDF generado: ${outPath}`)
