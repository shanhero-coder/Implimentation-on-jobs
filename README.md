# Student Opportunity & Hackathon Hub

A clean, browser-based eligibility matcher and opportunity tracker that lets students compare their academic profile, team setup, and skills against structured rules for hackathons, scholarships, internships, and competitions.

---

## 1. Project Overview & Purpose

Finding student opportunities often requires reading long rulebooks just to figure out whether your academic year, department, CGPA, or team size qualifies. **Student Opportunity & Hackathon Hub** turns eligibility rules into an interactive, real-time cross-match checklist.

### What It Does
- **Live Student Profile Matching**: Enter your academic level (`Undergraduate`, `Graduate / Postgraduate`, or `High School / College`), study year, department, university type, CGPA, team size, preferred mode, Student ID status, conflict-of-interest confirmation, and technical skills.
- **Rule-by-Rule Eligibility Engine**: Automatically evaluates every opportunity against your profile and classifies each listing into one of three states:
  - **Eligible**: All required rules are met.
  - **Almost Eligible**: Core academic criteria match, with only adjustable requirements remaining (such as team size or confirming a valid Student ID).
  - **Not Eligible**: One or more fixed eligibility constraints do not match.
- **Expandable Cross-Match Breakdown**: Inspect a side-by-side comparison table showing the required criterion, your current value, and pass/adjust/mismatch status for every rule.
- **Curated Default Catalog + Custom Entries**: Ships with preloaded opportunities—including **Byte City — AI Hackathon (RUET CSE Fest 2K27)**, research micro-grants, programming contests, and fellowships—and allows you to add, edit, search, filter, and delete custom opportunities.
- **Zero-Setup Privacy**: Everything runs locally in your browser with automatic `localStorage` persistence and no sign-up or external tracking.

---

## 2. Setup & Run Instructions

### Prerequisites
- **Node.js** (v18 or newer recommended)
- **npm** (comes bundled with Node.js)

> **Note on Environment Variables**: Although `.env.example` exists from the starter template, **no `.env` file or API keys are required** to install, run, or build this application.

### Install Dependencies
```bash
npm install
```

### Run Locally (Development Server)
```bash
npm run dev
```
The Vite dev server starts on port `3000` (`vite --port=3000 --host=0.0.0.0`). Open:
- `http://localhost:3000`

### Type-Check & Lint
```bash
npm run lint
```
Runs `tsc --noEmit` to verify TypeScript types across the codebase.

### Build & Preview Production Bundle
```bash
npm run build
npm run preview
```
`npm run build` outputs the compiled static assets into the `dist/` directory, and `npm run preview` serves that production build locally for verification.

---

## 3. Tech Stack

### Active Application Stack
| Layer | Technology | Purpose |
| --- | --- | --- |
| **Language** | TypeScript (`^7.0.2`) | Static typing for student profiles, opportunity schemas, and matching logic |
| **UI Framework** | React (`^19.0.1`), React DOM (`^19.0.1`) | Component-based SPA architecture and reactive state management |
| **Build Tool** | Vite (`^8.3.0`), `@vitejs/plugin-react` (`^6.1.1`) | Fast local dev server (port 3000) and production bundling |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`, `tailwindcss` `^4.3.3`) | Utility-first styling, responsive layout, and typography theme tokens |
| **Icons & Fonts** | `lucide-react` (`^0.546.0`), Google Fonts | Crisp UI icons and `Bricolage Grotesque`, `Plus Jakarta Sans`, & `JetBrains Mono` |

### Browser Storage
- All user data is persisted locally in the browser using `window.localStorage`:
  - `simple_opp_matcher_profile_v1`: Saves your student profile inputs and selected skills.
  - `simple_opp_matcher_opportunities_v1`: Saves your opportunity list (including edits and custom opportunities).
- Using **Reset Info** restores the default student profile, and clearing site storage in your browser resets all saved opportunities to defaults.

### Hosting Notes
- Because the application is a **100% client-side Static Single-Page Application (SPA)** with no backend routes, databases, or server-side secrets, `npm run build` produces a self-contained `dist/` folder.
- You can deploy `dist/` directly to any static hosting provider—such as **Vercel**, **Netlify**, **GitHub Pages**, or **Cloudflare Pages**—using `npm run build` as the build command and `dist` as the publish directory.

### Note on Unused Starter Template Dependencies
The repository's `package.json` still lists several packages inherited from the initial starter template that are **not imported or used** by the application runtime:
- Runtime entries not used in `src/`: `express`, `dotenv`, `@google/genai`, `motion`
- Dev entries not used in `src/`: `@types/express`, `tsx`, `esbuild`

No Express server or runtime SDK calls exist in the project.

---

## 4. AI Tools Used

- **Development Assistance**: **Google AI Studio** and **Gemini** were used during development to help design the eligibility cross-matching workflow, scaffold React/TypeScript components, refine UI copy, and draft project documentation.
- **No Runtime AI or Backend Services**: The shipped application itself includes **no integrated AI features**, **no runtime LLM API calls**, **no API keys**, and **no backend servers**. All eligibility matching is computed deterministically in the browser using TypeScript logic (`src/utils/eligibilityMatcher.ts`).
