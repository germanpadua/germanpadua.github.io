---
locale: es
slug: ign-cli
title: ign-cli
summary: Una herramienta de terminal para consultar ortofotos, mapas y perfiles de elevación de España con los servicios públicos del IGN.
role: Diseño y desarrollo
period: Diciembre 2026
year: 2026
order: -1
status: shipped
visibility: public
featured: true
domains: [Cartografía, herramientas de desarrollo]
stack: [Python, Click, HTTPX]
highlights:
- Valido las imágenes para detectar teselas vacías aunque el servidor responda con éxito.
images:
- file: ortho-madrid-1956
  alt: Madrid · AMS 1956–1957 · CC BY 4.0 scne.es
- file: ortho-madrid-2020
  alt: Madrid · PNOA 2020 · CC BY 4.0 scne.es
links:
  repo: https://github.com/germanpadua/ign-cli
---

## Cómo ha cambiado Madrid

Para comparar dos épocas fijé las mismas coordenadas y el mismo tamaño de salida para el Vuelo Americano de 1956–1957 y el PNOA de 2020. Ambas imágenes se pueden superponer sin desplazar las calles.

## Cuando una descarga falla en silencio

Un servicio puede responder con HTTP 200 y devolver una tesela vacía o un JPEG incompleto. La herramienta comprueba la estructura y el contenido de la imagen antes de guardar el resultado. Los scripts que la utilizan pueden distinguir un error de descarga de una consulta sin datos.

AMS 1956–1957 · PNOA 2020 · CC BY 4.0 [scne.es](https://www.scne.es/)
