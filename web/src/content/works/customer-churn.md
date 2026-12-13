---
title: Telecom Customer Churn Prediction
year: 2026
role: Data preparation, model training, and evaluation
tags: [Python, scikit-learn, Pandas, Logistic Regression, GridSearchCV]
link: https://github.com/gksharan/customer_churn_prediction
---

## Project

A machine learning case study that predicts whether a telecom customer is likely to leave the service, using the public Telco Customer Churn dataset.

## Approach

- Load the dataset and prepare a stratified 80/20 train/test split.
- Handle missing total charges, scale numerical features, and one-hot encode categorical features.
- Tune a class-balanced logistic regression model with five-fold cross-validation.
- Evaluate predictions with classification metrics, a confusion matrix, and an ROC curve.
- Save the complete preprocessing and model pipeline so it can score new customer records.

## Stack

Python, Pandas, scikit-learn, Logistic Regression, GridSearchCV, and Matplotlib.

## Outputs

The pipeline writes the trained model, churn distribution chart, confusion matrix, ROC curve, and metrics CSV. The repository README includes setup instructions and explains how to run predictions on a new CSV.
