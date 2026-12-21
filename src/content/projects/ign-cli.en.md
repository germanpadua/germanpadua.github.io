---
locale: en
slug: ign-cli
title: ign-cli
summary: A command-line tool for exploring aerial photographs, maps and elevation profiles from Spain’s public mapping services.
role: Design and implementation
period: December 2026
year: 2026
order: -1
status: shipped
visibility: public
featured: true
domains: [Cartography, developer tools]
stack: [Python, Click, HTTPX]
highlights:
- I check downloaded images for blank tiles even when the server reports success.
images:
- file: ortho-madrid-1956
  alt: Madrid · AMS 1956–1957 · CC BY 4.0 scne.es
- file: ortho-madrid-2020
  alt: Madrid · PNOA 2020 · CC BY 4.0 scne.es
links:
  repo: https://github.com/germanpadua/ign-cli
---

## How Madrid changed

I requested the same coordinates and output dimensions from the 1956–57 aerial survey and PNOA 2020. The images line up so visitors can compare individual streets.

## When a download silently fails

A mapping service can return HTTP 200 with a blank tile or a truncated JPEG. The CLI checks the image structure and content before writing the file. Scripts can distinguish a failed download from a query with no data.

AMS 1956–1957 · PNOA 2020 · CC BY 4.0 [scne.es](https://www.scne.es/)
