# CV interactivo — Joaquín Abelleira

CV personal con dos modos de visualización (vista normal y modo consola navegable por
comandos), temas de color inspirados en paletas clásicas de terminal Linux, y descarga
a PDF vía impresión del navegador.

Los textos y datos del CV viven en [`cv.md`](./cv.md) como referencia legible; la fuente
estructurada que consume la app es [`src/data/cv.ts`](./src/data/cv.ts).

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
