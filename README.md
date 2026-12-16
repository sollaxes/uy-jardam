# Үй-Жардам (Uy-Jardam)

**AI-assisted PWA for home emergencies in Bishkek**

*"Үй-Жардам" means "Home Help" in Kyrgyz.*

## Problem

Home emergencies happen suddenly: a burst pipe or radiator, a flooded apartment, a smell of gas, sparking sockets or a power failure, a broken mercury thermometer. In these moments people panic. They don't know the first steps to take, where the main water valve or electrical panel is, or which service to call. Every minute of delay means more damage to the home, the neighbours below, and sometimes to people's health.

## Aim

Give residents of Bishkek a simple, fast, offline-first app that tells them **what to do in the first minutes** of a home emergency and **whom to call**, and helps them prepare in advance by knowing their own home.

## MVP features

- **SOS categories with offline step-by-step instructions:** water leak / burst pipe, radiator, flooding, gas smell, electricity, broken mercury thermometer. Instructions work without internet.
- **One-tap Bishkek emergency numbers:** 101 (fire and rescue), 102 (police), 103 (ambulance), 104 (gas service), 112 (single emergency number), plus city utility services.
- **"My Home":** the user saves photos and notes showing where the main water valve, the meters and the electrical panel are, so anyone in the family can find them in a hurry.
- **AI chat:** describe the situation in your own words (Russian, Kyrgyz or English) and get calm, concrete next steps.

## Planned later

- **Photo recognition:** take a photo of the problem and the AI suggests the category and the first steps.
- **Outage map:** water, power and gas outages in the city, reported by users.
- **Post-incident templates:** ready texts for the building management, neighbours or insurance, with a photo checklist.

## Tech stack

- **Frontend:** React, as a Progressive Web App (installable, offline via service worker)
- **Backend and data:** Firebase (Auth, Firestore, Storage, Hosting)
- **AI:** an LLM API for the chat, and later a vision model for photo recognition

## Timeline (Dec 7 – 31, 2026)

| Week | Dates | Work |
|------|-------|------|
| 1 | Dec 7 – 13 | Research, requirements, emergency content and numbers, UI design, project setup |
| 2 | Dec 14 – 20 | SOS categories with offline instructions, emergency numbers, PWA setup |
| 3 | Dec 21 – 27 | "My Home" with photos (Firebase), AI chat |
| 4 | Dec 28 – 31 | Testing, fixes, deployment, demo video and report materials |

## Author

**Sadilia Alieva**, 3rd-year student, Ala-Too International University, Faculty of Engineering and Informatics.
Industrial internship (Project track), Fall 2026.

> Disclaimer: the app gives first-step guidance only. In any danger to life, call 112 or the relevant emergency service immediately.

## How to run

```bash
npm install
npm run dev       # development server at http://localhost:5173
npm run build     # production build in dist/ (with service worker)
npm run preview   # serve the build to test the PWA and offline mode
```

## Project structure

```
src/
  main.jsx            entry point, router
  App.jsx             screens and bottom navigation
  data/categories.js  SOS categories and offline steps
  data/numbers.js     Bishkek emergency numbers
  pages/              Home (SOS), Category, Numbers, MyHome, Chat
public/               app icons
vite.config.js        Vite + PWA (manifest and service worker)
```
