# Deepfake TruthLens

> **Hackathon group project · Frontend development**

Deepfake TruthLens is a group hackathon project exploring how a digital-media verification experience could help people understand potentially manipulated or AI-generated content.

This repository contains the web frontend built with React and TypeScript. The interface presents a landing experience, an analysis-report dashboard concept, explanatory sections, and developer/API information.

## My contribution

**Role: Frontend Developer**

My contribution to the group project was frontend development. This repository should be understood as collaborative hackathon work, not a solo project.

## Frontend experience

The current interface includes:

- A landing page introducing the Deepfake TruthLens concept.
- An analysis-report screen with visual sections for verdicts, charts, visual/timeline/voice analysis, and AI insights.
- An informational page presenting the proposed detection-model concepts.
- A developer API information page with illustrative endpoint and request/response examples.
- Responsive layouts, animated UI elements, and a dark visual theme.

**Implementation note:** The analysis report, confidence values, model descriptions, and API examples currently shown in the interface are presentation/demo content. This repository contains the frontend; it does not establish that a production deepfake-detection backend or the documented API endpoints are connected and operational. Treat the interface as a hackathon frontend prototype unless a working service is separately demonstrated.

## Tech stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui and Radix UI components
- Framer Motion
- React Router
- Lucide icons
- Three.js / React Three Fiber

## Run locally

### Prerequisites

- Node.js
- npm

### Setup

```bash
git clone https://github.com/ajaysreeramv-png/deepfake.git
cd deepfake
npm install
npm run dev
```

Vite will print the local development URL in the terminal (typically `http://localhost:5173`).

### Available scripts

```bash
npm run dev       # Start the development server
npm run build     # Type-check and create a production build
npm run typecheck # Run the TypeScript check
npm run lint      # Run ESLint
npm run preview   # Preview the production build
```

## Project structure

```text
src/
├── components/
│   ├── common/
│   ├── layout/
│   ├── results/
│   ├── sections/
│   ├── three/
│   └── ui/
├── hooks/
├── lib/
├── pages/
│   ├── AboutPage.tsx
│   ├── ApiPage.tsx
│   ├── LandingPage.tsx
│   └── ResultsPage.tsx
├── App.tsx
└── main.tsx
```

## Project context

- **Project type:** Hackathon group project
- **My role:** Frontend development
- **Repository:** [ajaysreeramv-png/deepfake](https://github.com/ajaysreeramv-png/deepfake)

