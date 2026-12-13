---
title: Spectra — From Spectra to Structure
year: 2026
role: Machine learning research prototype
tags: [Python, PyTorch, RDKit, IR, NMR, Streamlit]
link: https://github.com/gksharan/spectra
---

## Project

Spectra explores how machine learning can help infer molecular properties and possible structures from infrared (IR), proton NMR, and carbon-13 NMR measurements.

## Approach

- Prepare numerical features from the IR and NMR spectra and derive molecular labels with RDKit.
- Train a shared PyTorch multi-task model to estimate functional groups and atom counts.
- Use Monte Carlo dropout to show prediction variability, then rank candidates from the available molecule library.
- Evaluate candidate ranking with top-k accuracy and median rank, including comparison with a random baseline.
- Provide a Streamlit interface for exploring held-out examples and predicted candidates.

## Stack

Python, PyTorch, RDKit, NumPy, Pandas, scikit-learn, PyArrow, and Streamlit.

## Scope

This is an experimental research prototype, not a validated chemical identification system. Predictions are estimates, candidate ranking is limited to the included library, and real-world identification needs qualified chemical validation.
