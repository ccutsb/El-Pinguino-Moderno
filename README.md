# El Pingüino Moderno — Landing

Landing page estática de **El Pingüino Moderno**, proyecto educativo en
español sobre Linux moderno, y de su primer libro.

## Estructura

```
index.html            Página completa (una sola página, scroll simple)
css/styles.css        Estilos (mobile-first, paleta negro/blanco/naranja)
js/main.js            Efectos progresivos (tipeo de terminal, apariciones
                      al hacer scroll, respaldo de embeds de Payhip)
assets/
  logo.svg            Isotipo estándar (pie de página, favicon)
  logo-libro.svg      Variante con libro (apertura)
  og-image.png        Imagen para compartir en redes (1200×630)
  apple-touch-icon.png
LICENSE
```

Sin build step, sin backend, sin dependencias: se despliega tal cual en
GitHub Pages. El único script externo es el de los embeds de Payhip
(cargado una sola vez, con `defer`). Los efectos son JS vanilla y
respetan `prefers-reduced-motion`; sin JS la página se ve completa.

## Cómo desplegar en GitHub Pages

1. Sube este repositorio a GitHub (rama `main`).
2. En GitHub: **Settings → Pages**.
3. En **Source**, elige **Deploy from a branch**.
4. En **Branch**, selecciona `main` y la carpeta `/ (root)`. Guarda.
5. Espera 1-2 minutos; la página quedará en
   `https://TU-USUARIO.github.io/El-Pinguino-Moderno/`.

## Pendientes para el autor

- **Capturas del interior**: en `index.html`, sección `#vista-previa`,
  reemplazar los tres bloques marcados con
  `<!-- reemplazar con captura de página X -->` por `<img>` reales.
- **Portada del libro**: en la misma sección hay una portada provisional
  dibujada en CSS (`.book-cover`); reemplazarla por la imagen real de la
  portada (conserva su propia paleta — es imagen de producto).
- **Instagram**: en el pie de página hay un enlace comentado; descomentar
  y poner el usuario real.
- **Analítica (opcional)**: en el `<head>` hay un snippet de Plausible
  comentado; descomentar y ajustar `data-domain` si se quiere usar.
- **Logos originales**: los SVG de `assets/` son trazados vectoriales del
  isotipo. Si se prefieren los PNG originales, basta con reemplazar los
  archivos manteniendo los mismos nombres (o actualizar los `src` en
  `index.html`).
