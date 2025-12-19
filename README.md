# Lifestyle Disease Risk Analysis App

A responsive React web application featuring an interactive circular animation displaying 10 disease risk indicators with smooth continuous rotation, drag-to-rotate functionality, and detailed disease information screens.

## Features

- **Circular Animation**: 10 disease icons rotate continuously in a smooth loop
- **5 Visible Icons**: Only 5 icons are prominently visible at any time on the circular path
- **Drag/Slide Interaction**: Users can manually rotate the circle by dragging
- **Disease Details**: Click any disease to view detailed information
- **Animated Scores**: Score animates from 0 to final value when detail screen opens
- **Lifestyle Contribution**: Animated slider showing lifestyle impact (left to right animation)
- **Responsive Design**: Works seamlessly on all screen sizes
- **Smooth Animations**: Lag-free performance using requestAnimationFrame

## Tech Stack

- React 18
- Vite
- TailwindCSS
- Lucide React

## Quick Start

```bash
npm install
npm run dev
```

## Deploy to Vercel

1. Push this repository to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Vite and deploy automatically

## Deploy to Netlify

1. Push this repository to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect to GitHub and select your repository
5. Build settings are auto-detected (build command: `npm run build`, publish directory: `dist`)

## Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── CircularCarousel.jsx
│   ├── DiseaseIcon.jsx
│   └── DiseaseDetail.jsx
├── data/
│   └── diseases.js
├── App.jsx
├── main.jsx
└── index.css
```

## Disease Data

The app displays 10 diseases:
1. Obesity
2. Thyroid Health
3. NAFLD
4. Cardiac Health
5. Dyslipidemia
6. Oxidative Stress
7. Metabolic Syndrome
8. Hypertension
9. PCOS/PCOD
10. Type 2 Diabetes

Each disease includes:
- Risk score (0-100)
- Risk level (Healthy, Increased, High, Very High)
- Causes
- Effects
- Actionable insights
- Lifestyle contribution percentage
- Health rank comparison
