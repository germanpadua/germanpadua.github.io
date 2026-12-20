---
locale: en
slug: pseudo-riemannian-gnn
title: Graph Neural Networks on Pseudo-Riemannian Manifolds
summary: 'My bachelor’s thesis connects differential geometry and graph neural networks, studying how non-Euclidean representations change what a network learns, from foundations to advanced concepts.'
role: Author of the entire bachelor's thesis
period: September 2023 - June 2024
year: 2024
order: 3
status: shipped
visibility: public
featured: true
domains:
- differential geometry
- learning on graphs
- deep learning
- applied mathematics
stack:
- Python
- PyTorch
- NumPy
- NetworkX
- Jupyter
- conda
links:
  repo: https://github.com/germanpadua/GCN-Pseudo-Riemannian-Manifold
metrics:
- value: 9.9/10
  label: Score given by the panel
  basis: record
highlights:
- Differential geometry foundations on pseudo-Riemannian manifolds and pseudo-hyperboloids.
- Exponential and logarithmic maps from the tangent space plus analysis of geodesic disconnection.
- Systematic experimental comparison across QGCN, GCN, and GAT with hyperparameter tuning.
limits:
- Academic work based on the QGCN/HGCN reference architecture and code.
- Results depend on dataset, configuration and task.
---

## Why change the geometry?

A graph neural network learns node representations from features and connections. The geometry of the representation space shapes the relationships it can express. My bachelor’s thesis studied these networks on pseudo-Riemannian manifolds.

## From mathematics to training

The work covers indefinite metrics, geodesics and pseudo-hyperboloids. Geodesic completeness and geodesic connectedness are different properties in this setting. Exponential and logarithmic maps connect the manifold and tangent space to implement the network’s operations.

## My contribution

I studied the foundations, adapted the reference implementation, examined geometric operations and optimisation methods, and ran experimental comparisons with GCN and GAT. This includes training, hyperparameter search and analysis of learned representations. QGCN is the original architecture. My contribution is its study, adapted implementation and evaluation.
