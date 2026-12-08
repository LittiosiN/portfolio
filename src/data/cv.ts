// Fuente única de datos del CV. El contenido "humano" vive en ../../cv.md;
// este archivo es su contraparte estructurada, consumida por ambos modos (normal y consola).

export interface Job {
  id: string
  title: string
  subtitle: string
  when: string
  blurb: string
  bullets: string[]
  tags: string[]
  moreDetail?: string
}

export interface EarlyItem {
  when: string
  text: string
}

export interface Project {
  id: string
  name: string
  subtitle: string
  stackLine?: string
  checks: string[]
  note?: string
}

export const profile = {
  name: 'Joaquín Ignacio Abelleira Iglesias',
  role: 'Senior Full Stack Developer — React/TypeScript · Node/NestJS · Java',
  location: 'Buenos Aires, Argentina · 20+ años de experiencia en desarrollo de software',
  email: 'joaquinabelleira@gmail.com',
  linkedin: 'https://linkedin.com/in/joaquin-ignacio-abelleira-iglesias-a30332193',
}

export const summary =
  'Desarrollador full stack con <b>más de 20 años</b> de trayectoria, desde BASIC/Pascal en el secundario técnico ' +
  'hasta arquitecturas modernas con <b>React</b>, <b>TypeScript</b>, <b>Node/NestJS</b> y <b>Java</b>. Más allá de la ejecución, tengo ' +
  'experiencia real diseñando arquitecturas desde cero — decisiones de modelado de datos, autenticación, ' +
  'migración de datos en producción y CI/CD — y en roles de equipo asumí de forma natural responsabilidades ' +
  'de mentoring y definición de criterios técnicos.'

export const jobs: Job[] = [
  {
    id: 'wmca',
    title: 'Consultora de tecnología',
    subtitle: 'Desarrollador Full Stack',
    when: '2023 — actualidad',
    blurb: 'Proyecto para una de las principales petroleras del país: WMCA (Wells Manager Center Asistido), sistema de gestión de pozos.',
    bullets: [
      'Desarrollo desde cero de uno de los microfrontends del sistema: <b>React 18 + TypeScript + Vite + MUI</b>, con Module Federation.',
      'Adopción de <b>React Query</b> para server-state, separado correctamente del estado de UI.',
      'Lint estricto y testing con <b>Vitest</b>; mantenimiento de un módulo legacy heredado de mayor complejidad.',
      'Trabajo ocasional en los microservicios backend del sistema: <b>Java/Spring Boot</b> y <b>NestJS + TypeORM + PostgreSQL</b>.',
    ],
    tags: ['React', 'TypeScript', 'Vite', 'NestJS', 'Java', 'Docker'],
  },
  {
    id: 'newsroom',
    title: 'Proyecto independiente',
    subtitle: 'Arquitecto & Desarrollador Full Stack',
    when: '2016 — actualidad',
    blurb: 'Diseño y sostenimiento autónomo de la infraestructura completa de un medio digital (16.000+ artículos).',
    bullets: [
      'Diseñé una arquitectura propia de <b>tres servicios</b>: API (Node/Express/MongoDB), panel de administración (Next.js/React) y sitio público (Gatsby).',
      'Definí un esquema de autenticación en <b>dos niveles</b>, con rate limiting consciente de proxy reverso.',
      'Diseñé un modelo de datos con slugs únicos, redirecciones automáticas y snapshots de última publicación para diffing editorial.',
      'Lideré la migración de <b>más de 16.000 artículos</b> desde un sistema legacy, con scripts idempotentes y reversables.',
      'Implementé un flujo de deploy: el panel dispara y monitorea pipelines de <b>CI/CD</b> desde la propia interfaz.',
    ],
    tags: ['Node.js', 'MongoDB', 'Next.js', 'Gatsby', 'GCP', 'Firebase'],
    moreDetail:
      'SEO técnico avanzado (sitemap con lastmod real por artículo, sitemap específico para Google News, feed RSS, ' +
      'metadata Open Graph/JSON-LD) y estrategia de PWA con cacheo consciente del tipo de contenido. Sostengo también, ' +
      'de forma autónoma, la infraestructura productiva completa (VPS, pipelines de CI/CD, servicios cloud), habiendo ' +
      'liderado antes el reemplazo de una generación previa de esta misma infraestructura.',
  },
  {
    id: 'fravega',
    title: 'Frávega',
    subtitle: 'Desarrollador Full Stack',
    when: '2019 — 2023',
    blurb: 'Backoffice y aplicación principal del Marketplace de Frávega.',
    bullets: [
      'Referente técnico informal del equipo: <b>onboarding, seguimiento y code review</b> de nuevos integrantes.',
      'Definición de criterios de manejo de errores, estado y patrones de diseño del equipo.',
      'Lideré la <b>migración a TypeScript</b> de los servicios de backoffice y la actualización de Next.js.',
    ],
    tags: ['React', 'Next.js', 'NestJS', 'GraphQL', 'MongoDB'],
  },
]

export const earlyCareer: EarlyItem[] = [
  { when: '2004—2006', text: 'Consultora — Lotus Notes/LotusScript, clientes Banco Macro y Danone.' },
  { when: '2006—2009', text: 'Gameloft — porting de videojuegos J2ME para mercado norteamericano (Sidekick Slide) y BlackBerry, dentro del equipo dedicado a las certificaciones más estrictas del cliente.' },
  { when: '2009', text: 'TGV — desarrollo Java/J2EE para un sistema de un organismo de la ONU.' },
  { when: '2009—2010', text: 'Etermax — app de compra/venta de instrumentos financieros para BlackBerry, J2ME.' },
  { when: '2010—2015', text: 'Acro Soluciones (cofundador) — soluciones a medida en PHP y gestión de contenidos (Alfresco CMS), cliente Medife.' },
]

export const projects: Project[] = [
  {
    id: 'newsroom-stack',
    name: 'Newsroom Stack',
    subtitle: 'Plataforma editorial propia · proyecto independiente · 2016—actualidad',
    checks: [
      'Arquitectura integral: API (Node/Express/Mongo) + panel CMS (Next.js/React) + sitio público (Gatsby)',
      'Dispara y monitorea deploys de <b>CI/CD</b> desde la propia UI del panel',
      '<b>~16.000 artículos</b> migrados con scripts idempotentes y reversables',
    ],
    note: 'En preparación: demo pública con datos de ejemplo.',
  },
  {
    id: 'wmca',
    name: 'WMCA',
    subtitle: 'Wells Manager Center Asistido · sistema corporativo · 2023—actualidad',
    checks: [
      'Frontend en microfrontends: <b>React 18 · Vite 7 · MUI 7</b> · Module Federation',
      'Microservicios <b>NestJS + TypeORM + PostgreSQL</b> y <b>Java/Spring Boot</b>',
      'ESLint estricto, Vitest nativo, CI en GitLab con gate de npm audit',
    ],
  },
]

export const skills = {
  Frontend: ['React', 'TypeScript', 'Next.js', 'Gatsby', 'MUI', 'Redux Toolkit', 'React Query', 'Module Federation'],
  Backend: ['Node.js', 'Express', 'NestJS', 'GraphQL', 'Java', 'Spring Boot'],
  Datos: ['MongoDB', 'Mongoose', 'PostgreSQL', 'TypeORM'],
  'Infra / DevOps': ['Docker', 'GitHub Actions', 'GitLab CI/CD', 'Jenkins', 'GCP', 'Firebase', 'Linux/VPS'],
}

export const education = [
  'Técnico Programador — E.T. Nº3 María Sánchez de Thompson (1999—2004)',
  'Ingeniería en Sistemas — UBA (no finalizada)',
  'Español — nativo · Inglés — intermedio',
]

export const aiWorkflow = {
  heading: 'Flujo de trabajo potenciado por IA',
  bullets: [
    'Delego investigación y diagnóstico de código en paralelo (sub-agentes) para analizar arquitecturas completas antes de tomar decisiones de diseño.',
    'Planificación conjunta de features y refactors de arquitectura antes de escribir código.',
    'Generación y revisión de scripts de migración de datos en producción (idempotentes, con modo dry-run por defecto).',
    'Debugging asistido sobre bases de código grandes y heredadas.',
    'Este mismo CV y su sitio interactivo fueron construidos íntegramente con este flujo de trabajo.',
  ],
}
