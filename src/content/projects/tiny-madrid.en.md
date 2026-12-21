---
locale: en
slug: tiny-madrid
title: Tiny Madrid
summary: An illustrated Madrid you can drive around in a SEAT 600. Its collaborative brush evaluates each suggestion before generating an image.
role: Map and collaborative brush development
period: November 2026
year: 2026
order: 0
status: shipped
visibility: public
featured: true
domains: [Cartography, Model evaluation]
stack: [Python, JavaScript, Clef, Cloudflare Workers, D1, R2]
highlights:
- I tested seven configurations. The selected one made the expected decision in 260 of 280 labelled cases.
images:
- file: tiny-madrid-after
  alt: Illustrated Christmas market in Puerta del Sol
links:
  demo: https://tinymadrid.app/
  repo: https://github.com/germanpadua/tiny-madrid-clef
---

## A Christmas market in Sol

A visitor asked for wooden stalls, strings of lights and a fir tree in Puerta del Sol. The illustration on this page shows the published proposal. The original square is based on Madrid City Council’s 2024 municipal 3D mesh.

## When to generate an image

Visitors pick a spot and describe a change. Clef answers nine questions in one call. The app uses those answers to request clarification, block the proposal or prepare instructions for the image generator.

The selected configuration made the expected decision in 260 of 280 labelled cases. Simple objects were the hardest group (28 out of 40). The public repository includes the examples and results for all seven configurations.
