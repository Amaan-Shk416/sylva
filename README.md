# 🌸 Sylva — Explainable AI Iris Classification Platform

Sylva is an educational machine learning web application that demonstrates how a custom-built **K-Nearest Neighbors (KNN)** classifier predicts Iris flower species while providing transparent, explainable insights into every prediction.

Unlike traditional black-box demonstrations, Sylva combines a deterministic machine learning engine with an interactive React interface to help users understand **how** predictions are made, not just **what** the prediction is.

---

## ✨ Features

### 🌼 Analysis Studio

* Interactive flower measurement controls
* Hybrid slider and numeric inputs
* Live Iris species prediction
* Dynamic confidence distribution
* AI Botanical Analyst explanations
* Species overview with botanical information

### 🌿 Compare Studio

* Side-by-side comparison of two Iris specimens
* Independent prediction pipelines
* AI-generated comparison summary
* Trait comparison matrix
* Deterministic reasoning engine

### 📊 Model Insights

* Live model performance metrics
* Confusion matrix visualization
* Model configuration overview
* Educational explanation of the KNN algorithm
* Explainable AI principles

---

## 🤖 Machine Learning Engine

Sylva uses a completely custom JavaScript implementation of the K-Nearest Neighbors algorithm.

The ML pipeline includes:

* Embedded Iris dataset
* Dataset loader
* Deterministic train/test split
* StandardScaler implementation
* Custom KNN classifier
* Performance metrics engine
* Model wrapper

### Verified Model Performance

| Metric    |      Value |
| --------- | ---------: |
| Accuracy  | **93.33%** |
| Precision | **93.33%** |
| Recall    | **93.33%** |
| F1 Score  | **93.33%** |

---

## 🛠 Tech Stack

### Frontend

* React
* Vite
* Tailwind CSS v3
* React Router DOM

### Machine Learning

* Custom JavaScript KNN
* StandardScaler
* Deterministic evaluation pipeline

---

## 📁 Project Structure

```text
src/
├── assets/
├── components/
├── constants/
├── context/
├── data/
├── ml/
├── pages/
├── utils/
├── App.jsx
├── main.jsx
└── index.css
```

---

## 🚀 Getting Started

Clone the repository:

```bash
git clone <repository-url>
cd sylva-project
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

---

## 🏗 Architecture Highlights

* Context-driven application state
* Deterministic prediction pipeline
* Shared utility modules
* Minimal duplication
* Modular React component architecture
* Responsive interface
* Accessible semantic markup

---

## 📸 Screenshots

Recommended screenshots to include:

* Landing Page
* Analysis Studio
* Compare Studio
* Model Insights

---

## 🎯 Future Improvements

* UI animations and micro-interactions
* Additional accessibility auditing
* Performance optimization
* Deployment
* Extended dataset support

---

## 📄 License

This project was developed as part of an AI/ML internship learning program and is intended for educational purposes.
