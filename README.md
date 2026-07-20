# El Pingüino Moderno — Sitio

Sitio estático multi-página de **El Pingüino Moderno**, proyecto educativo
en español sobre Linux moderno, y de su libro.

## Estructura

```
index.html            Inicio (apertura + tip de la terminal)      ┐
libro.html            El Libro (contenido, interior, compra)      │ generados
muestra.html          Muestra gratis (embed de Payhip)            │ por
sobre.html            Sobre el proyecto y el autor                │ build.js
faq.html              Preguntas frecuentes                        ┘
build.js              Build mínimo en Node, sin dependencias
src/
  layout.html         Plantilla compartida (head, scripts)
  partials/nav.html   Barra de navegación (única fuente)
  partials/footer.html
  pages/*.html        Contenido de cada página + metadatos
css/styles.css        Estilos (mobile-first, paleta violeta/cian/esmeralda)
js/main.js            Menú móvil, tipeo de terminal, reveals, respaldo Payhip
assets/
  logo.png / logoconlibro.png   Originales subidos por el autor (1254px)
  logo-web.png / logo-libro-web.png   Derivados web (fondo transparente)
  favicon.png
  og-image.png        Imagen para compartir (1200×630)
  apple-touch-icon.png
LICENSE
```

## Editar y construir

Los `.html` de la raíz **no se editan a mano**: se generan desde `src/`.

1. Edita el contenido en `src/pages/`, o el nav/footer en `src/partials/`,
   o la plantilla en `src/layout.html`.
2. Corre `node build.js` (Node ≥ 14, sin `npm install` — cero dependencias).
3. Commitea todo, incluidos los `.html` regenerados.

GitHub Pages sirve los `.html` de la raíz tal cual: no hay build en CI,
ni backend, ni CMS. El script de Payhip se incluye solo en las páginas
con embed (`libro.html`, `muestra.html`), una única vez por página.

## Cómo desplegar en GitHub Pages

1. Push a la rama `main`.
2. En GitHub: **Settings → Pages → Deploy from a branch → `main` / root**.
3. La página queda en `https://ccutsb.github.io/El-Pinguino-Moderno/`.

## Pendientes para el autor

- **Portada real del libro**: en `src/pages/libro.html`, reemplazar el
  bloque `.book-cover` (marcado con comentario) por la imagen real.
- **Capturas del interior**: mismos marcadores
  `<!-- reemplazar con captura de página X -->` en `src/pages/libro.html`.
- **Fotografía del autor**: en `src/pages/sobre.html` hay un marco
  placeholder; reemplazarlo por la foto real (comentario con el snippet
  `<img class="autor-foto-img" ...>` listo para usar).
- **Instagram**: enlace comentado en `src/partials/footer.html`.
- **Analítica (opcional)**: snippet de Plausible comentado en
  `src/layout.html`.

Tras cualquiera de estos cambios: `node build.js` y commit.
