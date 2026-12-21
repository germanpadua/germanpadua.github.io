---
locale: es
slug: tiny-madrid
title: Tiny Madrid
summary: Un mapa ilustrado de Madrid que puedes recorrer en un SEAT 600. Su pincel colaborativo evalúa cada propuesta antes de generar la imagen.
role: Desarrollo del mapa y del pincel colaborativo
period: noviembre de 2026
year: 2026
order: 0
status: shipped
visibility: public
featured: true
domains: [Cartografía, Evaluación de modelos]
stack: [Python, JavaScript, Clef, Cloudflare Workers, D1, R2]
highlights:
- En 280 pruebas etiquetadas, el pincel tomó la decisión esperada en 260 casos.
images:
- file: tiny-madrid-after
  alt: Mercadillo de Navidad ilustrado en la Puerta del Sol
links:
  demo: https://tinymadrid.app/
  repo: https://github.com/germanpadua/tiny-madrid-clef
---

## Un mercadillo en Sol

Alguien pidió casetas de madera, guirnaldas y un abeto en la Puerta del Sol. La ilustración de esta página muestra la propuesta publicada. La plaza de partida procede de una reconstrucción basada en la Malla 3D 2024 del Ayuntamiento de Madrid.

## Cuándo merece la pena generar una imagen

El visitante elige un lugar y escribe qué cambiaría. Clef responde nueve preguntas en una llamada. La aplicación usa las respuestas para decidir si pide una aclaración, bloquea la propuesta o prepara las instrucciones para generar la imagen.

En el banco de 280 casos etiquetados, la configuración elegida tomó la decisión esperada en 260. Los objetos sencillos fueron el grupo más difícil (28 de 40). El repositorio público incluye los ejemplos y los resultados de las siete configuraciones probadas.
