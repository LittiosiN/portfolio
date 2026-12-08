---
nombre: "Joaquín Ignacio Abelleira Iglesias"
email: "joaquinabelleira@gmail.com"
telefono: "+54 11 3646-4445"
ubicacion: "Buenos Aires, Argentina"
linkedin: "linkedin.com/in/joaquin-ignacio-abelleira-iglesias-a30332193"
titulo: "Senior Full Stack Developer"
ingles: "Intermedio"
---

## Resumen

Desarrollador full stack con más de 20 años de trayectoria en la industria del software, desde BASIC/Pascal en el secundario técnico hasta arquitecturas modernas con React, TypeScript, Node/NestJS y Java. Especializado hoy en **React/TypeScript** en el frontend y **Node.js (Express/NestJS)** en el backend, con experiencia adicional en Java (Spring Boot) en proyectos corporativos de gran escala.

Más allá de la ejecución, tengo experiencia real diseñando arquitecturas desde cero: definí y construí de punta a punta un ecosistema de tres servicios (API REST, panel de administración y sitio público) para reemplazar una infraestructura legacy, tomando decisiones de modelado de datos, autenticación, migración de datos en producción y CI/CD. En roles de equipo asumí de forma natural responsabilidades de mentoring, definición de criterios de arquitectura y onboarding de nuevos integrantes.

## Experiencia

### Consultora de tecnología — Desarrollador Full Stack
**2023 — Actualidad**

Asignado a un proyecto para una de las principales empresas petroleras del país: **WMCA (Wells Manager Center Asistido)**, un sistema de gestión de pozos compuesto por un frontend en microfrontends y varios microservicios backend (NestJS y Java/Spring Boot).

- Desarrollo desde cero de uno de los microfrontends del sistema (**React 18 + TypeScript + Vite + MUI**, con **Module Federation**), que reemplaza gradualmente a un módulo legacy de peor calidad dentro del mismo shell corporativo.
- Adopción de **TanStack React Query** para manejo de estado de servidor, separando correctamente server-state de UI-state (a diferencia del módulo legacy, que resuelve todo con Redux puro y fetching manual).
- Configuración de linting estricto (ESLint flat config, reglas type-aware activas) y testing con **Vitest**, en contraste con la configuración heredada del módulo legacy, que mezclaba dos test runners sin resolver y desactivaba reglas de seguridad de tipos.
- Mantenimiento de un microfrontend legacy de base de código compleja, integrando nuevas features sin romper compatibilidad con el shell.
- Trabajo ocasional en los microservicios backend del sistema, en **Java/Spring Boot (JHipster)** y en **NestJS + TypeORM + PostgreSQL**, dentro de una arquitectura con observabilidad (Prometheus, OpenTelemetry), resiliencia (Resilience4j, OpenFeign) e integración con AWS (Secrets Manager, Cognito).

**Tecnologías:** React, TypeScript, Vite, MUI, Module Federation, React Query, Redux Toolkit, NestJS, TypeORM, PostgreSQL, Java, Spring Boot, Docker, GitLab CI/CD.

---

### Proyecto independiente — Arquitecto & Desarrollador Full Stack
**2016 — Actualidad**

Diseño, desarrollo y sostenimiento integral —de forma autónoma— de la infraestructura tecnológica completa de un medio de comunicación digital de alto volumen de contenido (más de 16.000 artículos), incluyendo dos migraciones sucesivas de stack legacy.

- Diseñé y construí desde cero una arquitectura moderna de tres servicios independientes: una **API REST en Node.js/Express/TypeScript con MongoDB**, un **panel de administración de contenidos en Next.js 16/React 19**, y un **sitio público en Gatsby/TypeScript/MUI**.
- Definí un esquema de autenticación con dos niveles deliberadamente separados (sesión de usuario para el CMS, token compartido para el consumo público del sitio), con rate limiting consciente de proxy reverso.
- Diseñé un modelo de datos con slugs únicos autogenerados, redirecciones automáticas ante cambios de URL, y un mecanismo de "snapshot de última publicación" para mostrar diffs editoriales sin mantener un historial de revisiones completo.
- Lideré la migración de contenido editorial de un sistema legacy (Markdown embebido directamente en el pipeline de build del sitio) a una API moderna: escribí scripts de migración y backfill idempotentes (dry-run por defecto, reversables, con flags de control) para más de 16.000 artículos y sus imágenes asociadas.
- Implementé en el panel de administración un flujo de deploy integrado: desde la UI de edición se puede disparar y monitorear en tiempo real un pipeline de CI/CD (GitHub Actions) del sitio público.
- Implementé SEO técnico avanzado en el sitio público (sitemap con `lastmod` real por artículo, sitemap específico para Google News, feed RSS, metadata Open Graph/Twitter/JSON-LD) y una estrategia de PWA con cacheo consciente del tipo de contenido.
- Sostengo de forma autónoma la infraestructura productiva completa: VPS, pipelines de CI/CD, y servicios cloud (Google Cloud Platform, Firebase — Storage, Hosting).
- Previamente sostuve una generación anterior de esta misma infraestructura (un sitio en PHP con un CMS estático administrado vía Jenkins), antes de liderar su reemplazo completo por la arquitectura actual.

**Tecnologías:** Node.js, Express, TypeScript, MongoDB/Mongoose, Next.js, React, NextAuth, Gatsby, MUI, GraphQL, Docker, GCP, Firebase, GitHub Actions, Jenkins, PHP.

---

### Frávega — Desarrollador Full Stack
**2019 — 2023**

Desarrollo, mantenimiento y evolución del ecosistema de backoffice y de la aplicación principal del Marketplace de Frávega.

- Referente técnico informal del equipo: mano derecha del líder técnico, a cargo de onboarding, seguimiento y code review de nuevos integrantes.
- Definí criterios de manejo de errores, manejo de estado y patrones de diseño a adoptar en el equipo, cuidando dejar margen a la creatividad individual.
- Lideré la migración a TypeScript de las interfaces de los servicios de backoffice, actualizando versiones de Next.js y adoptando mejores prácticas, complementado con testing unitario.
- Impulsé la creación de documentación técnica para reducir dependencias de conocimiento tácito dentro del equipo y agilizar la toma de tareas.
- Participé activamente en el diálogo con producto, aportando al análisis de requerimientos desde una perspectiva de experiencia de usuario.

**Tecnologías:** Node.js, React, TypeScript, Next.js, NestJS, Express, Styled Components, MongoDB (Mongoose), GraphQL, Docker, GitLab CI/CD.

---

### Inicios de carrera — Java, J2ME y PHP
**2004 — 2015**

> *Sección condensada — ver detalle expandido en la versión interactiva.*

- **Consultora (Lotus Notes/LotusScript)** — Desarrollo para clientes como Banco Macro y Danone. *(2004–2006)*
- **Gameloft** — Mantenimiento y porting de videojuegos en J2ME para el mercado norteamericano (Sidekick Slide) y BlackBerry, integrando el equipo dedicado a las estrictas certificaciones de calidad del cliente ("Danger Team"). *(2006–2009)*
- **TGV** — Desarrollo Java/J2EE para un sistema destinado a un organismo de Naciones Unidas. *(2009)*
- **Etermax** — Desarrollo y mantenimiento de una aplicación de compra/venta de instrumentos financieros para BlackBerry, en J2ME. *(2009–2010)*
- **Acro Soluciones** — Co-fundador. Desarrollo de soluciones a medida en PHP y gestión de contenidos (Alfresco CMS) para clientes como Medife. *(2010–2015)*

## Proyectos técnicos destacados

### Newsroom Stack — plataforma editorial propia (backend + panel de administración + sitio público)

Arquitectura integral que diseñé y construí desde cero para reemplazar un sistema legacy de gestión de contenido editorial: una API REST, un panel de administración (CMS) y un sitio público que sirve el contenido configurado en el panel. Es el mismo proyecto descrito en "Proyecto independiente" más arriba — acá el detalle técnico de cada componente.

- **API** — Node.js, Express, TypeScript, MongoDB/Mongoose, Jest/Supertest. Arquitectura en capas (router/controller/model) replicada de forma consistente en 15+ recursos. Dos esquemas de autenticación deliberadamente separados (sesión para el panel, token compartido para el sitio público). Migración real de +16.000 artículos con scripts idempotentes y reversables.
- **Panel de administración** — Next.js 16, React 19, NextAuth, editor de contenido enriquecido (BlockNote), drag & drop para la portada. Dispara y monitorea deploys de CI/CD (GitHub Actions) directamente desde la interfaz de edición. Manejo de errores consistente como valores de retorno, no excepciones.
- **Sitio público** — Gatsby, TypeScript, MUI. SEO técnico avanzado (sitemap con `lastmod` real por artículo, sitemap para Google News, RSS, JSON-LD), PWA con estrategia de cacheo consciente del tipo de contenido.

> *Nota: en preparación una instancia de demostración pública, con datos de ejemplo genéricos (sin relación con el dominio original del proyecto), para que cualquier visitante de este CV pueda probarla en vivo.*

### WMCA (Wells Manager Center Asistido) — sistema de gestión de pozos

Sistema corporativo compuesto por un frontend en microfrontends (Module Federation) y varios microservicios backend en NestJS y Java/Spring Boot. Participo tanto en el desarrollo del frontend como, ocasionalmente, en los servicios backend.

- **Frontend** — React 18, TypeScript 5.8, Vite 7, MUI 7, Module Federation, React Query, Redux Toolkit. Desarrollado desde cero por mí dentro del equipo, como reemplazo moderno de un módulo legacy preexistente del mismo sistema.
- **Backend** — microservicios en NestJS + TypeORM + PostgreSQL (con patrones como Strategy Pattern, pipes de validación custom, feature flags y migraciones versionadas) y en Java/Spring Boot vía JHipster (con observabilidad Prometheus/OpenTelemetry, resiliencia Resilience4j/OpenFeign e integración AWS).

## Flujo de trabajo potenciado por IA

Uso Claude Code como parte activa de mi flujo de desarrollo diario, no como autocompletado puntual:

- Delego investigación y diagnóstico de código en paralelo (sub-agentes) para analizar arquitecturas completas antes de tomar decisiones de diseño.
- Planificación conjunta de features y refactors de arquitectura antes de escribir código.
- Generación y revisión de scripts de migración de datos en producción (idempotentes, con modo dry-run por defecto).
- Debugging asistido sobre bases de código grandes y heredadas.
- Este mismo CV y su sitio interactivo fueron construidos íntegramente con este flujo de trabajo.

## Formación

- **Técnico Programador** — E.T. Nº3 María Sánchez de Thompson, Argentina (1999–2004)
- **Ingeniería en Sistemas** — Universidad de Buenos Aires (UBA) — no finalizada

## Stack técnico

- **Frontend:** React, TypeScript, Next.js, Gatsby, MUI, Styled Components, Redux Toolkit, React Query, Module Federation
- **Backend:** Node.js, Express, NestJS, GraphQL, Java (Spring Boot, J2EE)
- **Datos:** MongoDB/Mongoose, PostgreSQL/TypeORM
- **Infra/DevOps:** Docker, GitHub Actions, GitLab CI/CD, Jenkins, Google Cloud Platform, Firebase, administración de VPS/Linux
- **En aprendizaje:** Rust

## Idiomas

- Español — nativo
- Inglés — intermedio

## Habilidades blandas destacadas

- Mentoring y onboarding técnico de equipos
- Definición de criterios de arquitectura y buenas prácticas de equipo
- Gestión operativa integral (experiencia dirigiendo la operación completa de un pequeño negocio familiar: atención, caja, proveedores, equipo)
- Autonomía total en la toma de decisiones técnicas y sostenimiento de infraestructura productiva sin equipo de soporte
