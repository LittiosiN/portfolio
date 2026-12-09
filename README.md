# CV interactivo — Joaquín Abelleira

CV personal con dos modos de visualización (vista normal y modo consola navegable por
comandos), temas de color inspirados en paletas clásicas de terminal Linux, y descarga
a PDF vía impresión del navegador.

## Editar los textos del CV

Todo el contenido (experiencia, proyectos, skills, etc.) vive en [`cv.yaml`](./cv.yaml)
para la versión en español. Editá ese archivo, corré `npm run dev` o `npm run build` y
los cambios se reflejan solos — `src/data/cv.ts` solo lo parsea y tipa, no contiene datos.

Las negritas dentro de un texto se escriben como HTML simple: `<b>texto</b>`.

### Versión en inglés

[`cv.en.yaml`](./cv.en.yaml) tiene la misma estructura que `cv.yaml`, pero con placeholders
`"TODO: translate ..."` en cada campo. Traducilo campo por campo — el selector ES/EN de la
topbar ya está armado y funcionando, apenas el archivo tenga contenido real deja de mostrar
los placeholders. Los labels fijos de interfaz (encabezados de sección, botón de consola,
etc.) están en [`src/language/uiStrings.ts`](./src/language/uiStrings.ts), ya traducidos.

El modo consola siempre usa comandos y mensajes del intérprete en español (`help`, `ls`,
`cat`, hints), independientemente del idioma elegido — solo el contenido de los "archivos"
(`cat experiencia.md`, etc.) cambia según `cv.yaml`/`cv.en.yaml`.

## Desarrollo

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy a GitHub Pages

```bash
npm run deploy
```

Publica el contenido de `dist/` en la rama `gh-pages` del repositorio vía el paquete
[`gh-pages`](https://www.npmjs.com/package/gh-pages). El sitio queda servido en
`https://<usuario>.github.io/portfolio/` (el `base` en `vite.config.ts` debe coincidir
con el nombre del repositorio).

## Stack

React 19 + TypeScript + Vite, sin librerías de UI externas — todo el estilo está hecho
a mano con CSS variables para soportar el selector de temas.
