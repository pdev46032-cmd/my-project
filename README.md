# Sarkari Yojana Saathi

A modern, responsive, multilingual **AI Citizen Welfare Assistant** web application built with **React.js**, **Vite**, and modern CSS — designed with a refined Digital Public Infrastructure (DPI) aesthetic for an international hackathon presentation.

## Features

- **Home Dashboard** — Hero banner with quick voice launch, KPI stat cards, priority schemes, quick action tiles, category coverage chart, and accessibility readiness highlights.
- **Live Voice Assistant** — Animated glowing microphone orb & waveform visualizer, real Web Speech API (`SpeechRecognition` + `speechSynthesis`) with graceful interactive simulation fallback, live chat transcript, smart intent matching, quick prompts, and one-click session saving.
- **Language Selection** — Instant live switching across **English**, **हिन्दी (Hindi)**, and **ગુજરાતી (Gujarati)** with voice sample playback.
- **AI Scheme Finder** — Natural-language search bar, government level filter, target group filter, income range slider, category chips, and match score badges.
- **Eligibility Checker** — Interactive 4-step wizard evaluating citizens across Central and Gujarat State schemes with categorized match results.
- **Document Checklist** — Interactive readiness tracker persisted in `localStorage`, scheme-specific filtering, DigiLocker tips, and print-friendly layout.
- **Government Schemes Catalog** — 10 curated Central & Gujarat State welfare programs with bookmarking, card/table view toggle, and rich detail modal with TTS audio summary.
- **Conversation History** — Searchable & language-filterable timeline of past voice/AI chats, transcript JSON export, expand/collapse view, and resume-in-voice workflow.
- **Settings & Accessibility** — Profile customization, auto-speak & speech rate control, High-Contrast Dark Mode, font size scaling (Standard / Large / XL), reduced motion, notifications, and local demo data reset.

## Project Structure

```text
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles/
    │   └── index.css
    ├── context/
    │   └── AppContext.jsx
    ├── data/
    │   ├── translations.js
    │   ├── schemes.js
    │   ├── documents.js
    │   └── conversations.js
    ├── components/
    │   ├── Logo.jsx
    │   ├── Sidebar.jsx
    │   ├── Header.jsx
    │   ├── StatCard.jsx
    │   ├── SchemeCard.jsx
    │   ├── SchemeModal.jsx
    │   ├── VoiceVisualizer.jsx
    │   ├── ProgressBar.jsx
    │   ├── EmptyState.jsx
    │   └── ToastContainer.jsx
    └── pages/
        ├── DashboardPage.jsx
        ├── VoiceAssistantPage.jsx
        ├── LanguagePage.jsx
        ├── SchemeFinderPage.jsx
        ├── EligibilityPage.jsx
        ├── DocumentsPage.jsx
        ├── SchemesPage.jsx
        ├── HistoryPage.jsx
        └── SettingsPage.jsx
```

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.
