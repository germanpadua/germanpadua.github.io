---
locale: en
slug: dashboard-agricultura
title: Smart Agriculture Dashboard
summary: My master’s thesis brings satellite imagery, weather and field observations together to understand the evolution of an olive grove and provide early warnings of disease.
role: Author of the entire master's thesis
period: January - September 2025
year: 2025
order: 2
status: shipped
visibility: case-study
featured: false
confidentiality: Repository kept private while I clean third-party field data. The master's thesis report is public.
domains:
- remote sensing
- geospatial data
- applied data science
- visualization
stack:
- Python
- Dash
- dash-leaflet
- geopandas
- rasterio
- scikit-image
- Sentinel-2
- AEMET
- Docker
images:
- file: agricultura-concept
  alt: 'Illustrative olive grove observatory: vegetation map and crop evolution.'
  caption: Illustrative view based on the project.
metrics: []
highlights:
- 'Four integrated data sources in one workflow: Sentinel-2 via Copernicus CDSE (NDVI, OSAVI and NDRE indices), AEMET Open Data, field IoT sensors, and a Telegram bot for geotagged field photos.'
- '48-hour and 7-day olive leaf spot risk forecast with a traffic-light alert system translating spectral and weather signals into field decisions.'
- Anomalies are detected by comparing each date against the plot historical baseline and documented disease thresholds.
- Modular 5-view architecture (history, forecast, detections, satellite, and farm management) with disk caching and Docker packaging.
limits:
- The work measures trends and relative anomalies per plot, not classification against annotated ground truth.
- The analysis depends on the availability of cloud-free images, so there may be periods without useful data.
---

## The problem

Olive leaf spot is a widespread disease affecting olive groves. It causes leaves to fall and affects the quality of the harvested fruit. Although detection is not complex, infection can remain latent for a long time. The dashboard is designed to monitor the crop and alert when conditions are favourable for the disease to develop.

## What I built

A Python dashboard using Dash and Plotly, integrating Sentinel-2 imagery, vegetation indices, AEMET forecasts and observations sent through a Telegram bot. Users can explore the plot, inspect time series and compare evolution with previous periods.

## From data to interpretation

The project covers data acquisition and preparation, caching, visualisation and potential anomaly analysis. Unusual signals help guide inspection.

The image in this case study summarises the dashboard’s purpose. Its curves are illustrative results.
