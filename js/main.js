/* El Pingüino Moderno — efectos progresivos.
   Todo es mejora sobre una página que funciona sin JS:
   - Sin JS: el contenido completo es visible (incluida la salida de la terminal).
   - Con prefers-reduced-motion: no se anima nada.
   - Si Payhip no carga: cada embed muestra un enlace directo a su ficha. */

(function () {
  'use strict';

  /* Respaldo para los embeds de Payhip (siempre activo) */
  window.addEventListener('load', function () {
    setTimeout(function () {
      document.querySelectorAll('.payhip-embed-page').forEach(function (div) {
        if (div.childElementCount === 0) {
          var a = document.createElement('a');
          a.className = 'payhip-fallback';
          a.href = 'https://payhip.com/b/' + div.dataset.key;
          a.target = '_blank';
          a.rel = 'noopener';
          a.textContent = div.dataset.key === 'cjadW'
            ? 'Comprar el libro en Payhip →'
            : 'Descargar la muestra gratis en Payhip →';
          div.appendChild(a);
        }
      });
    }, 4000);
  });

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) return;

  /* La clase fx habilita en CSS los estados iniciales ocultos:
     así, sin JS (o con movimiento reducido) nada queda invisible. */
  document.documentElement.classList.add('fx');

  /* Aparición suave de secciones al entrar en viewport */
  var revealObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });

  document.querySelectorAll('.reveal').forEach(function (el) {
    revealObs.observe(el);
  });

  /* Terminal del tip: tipea el comando y "ejecuta" la salida al verse */
  var term = document.getElementById('tip-terminal');
  if (!term) return;

  var typed = term.querySelector('.typed');
  var outLines = term.querySelectorAll('.term-out .term-line');
  var command = typed.textContent;

  typed.textContent = '';
  term.classList.add('pending');

  var typeObs = new IntersectionObserver(function (entries) {
    if (!entries[0].isIntersecting) return;
    typeObs.disconnect();

    var i = 0;
    var timer = setInterval(function () {
      i += 1;
      typed.textContent = command.slice(0, i);
      if (i >= command.length) {
        clearInterval(timer);
        outLines.forEach(function (line, n) {
          setTimeout(function () {
            line.classList.add('in');
          }, 300 + n * 240);
        });
        setTimeout(function () {
          term.classList.add('done');
        }, 300 + outLines.length * 240);
      }
    }, 65);
  }, { threshold: 0.4 });

  typeObs.observe(term);
})();
