# TEAM PHOENIX — DIGITAL FLAGSHIP WEBSITE
### Strategic Website Redesign, Digital Identity, Engineering Portfolio & Corporate Partnership Platform
**Collegiate Club:** SAEINDIA Collegiate Club, Mepco Schlenk Engineering College (Autonomous), Sivakasi, Tamil Nadu, India  
**Official Motto / Tagline:** REBUILD. REINVENT. RISE.  
**Official Contact:** `teamphoenix@mepcoeng.ac.in`  

---

## 1. Project Overview

This repository hosts the digital flagship website for **TEAM PHOENIX**, an interdisciplinary student engineering organization operating under the SAEINDIA collegiate chapter at Mepco Schlenk Engineering College.

Transforming the prior template-driven site (`https://akhileshramamoorth.wixsite.com/phoenix`), this platform establishes an internationally competitive web presence communicating rigorous engineering at the intersection of:
- **Aerospace & Autonomous Aerial Platforms** (PHOENIX AERIS)
- **High-Performance Vehicle Engineering & Mobility** (PHOENIX VELOCIS)
- **Robotics, RC Platforms & Rapid Prototyping** (PHOENIX IGNIS)
- **Applied Bio-Inspired Research & Advanced Manufacturing**

---

## 2. Architecture & Design System

### Technical Stack
- **Framework:** React 18 with TypeScript 5
- **Build Engine:** Vite 6 (Lightning-fast HMR and optimized production bundles)
- **Styling Architecture:** Tailwind CSS 3 with custom Swiss-editorial extensions
- **Icons:** Lucide React
- **Design Language:** Precision engineering typography (Inter & JetBrains Mono), Swiss grid alignment, tactile telemetry badges, and restrained Phoenix Orange accents.

### Brand Color Tokens
| Token | Hex | Strategic Usage |
| :--- | :--- | :--- |
| **Phoenix Orange** | `#F26A21` | Primary technical accents, status badges, active indicators, primary CTAs |
| **Deep Charcoal** | `#17191D` | Dark section canvas, header, footer, technical contrast panels |
| **Graphite** | `#292D33` | Elevated card surfaces, HUD panels, borders |
| **Warm White** | `#F7F6F2` | High-contrast typography and clear backgrounds |
| **Muted Grey** | `#8A9099` | Telemetry captions, secondary descriptions, metadata |

---

## 3. Site Navigation & Page Architecture

1. **HOME (`/`):** Full-screen hero with authentic hardware composition, *"Engineering Beyond Convention"* manifesto, animated telemetry counters, 3 division showcases, featured projects, competition highlights, corporate alliance callouts, and recruitment CTA.
2. **ABOUT (`/about`):** History of Mepco SAE Collegiate Chapter (founded 30 Jan 2005) qualified distinctly from the modern TEAM PHOENIX revival; Vision & Mission; 6 Core Engineering Values; 6-Stage Engineering Ecosystem Pipeline.
3. **DIVISIONS (`/divisions`):** Comprehensive technical scope for PHOENIX AERIS, PHOENIX VELOCIS, and PHOENIX IGNIS. Includes an interactive charter toggle to inspect both the canonical RC/Foundational remit and the advanced Propulsion/Energy platform.
4. **PROJECTS (`/projects`):** Filterable portfolio of 8 active and R&D initiatives (Autonomous Ground Vehicle, FPV Drone Perching Mechanism, NIDAR Defense Robotics, Formula Bharat, AERIS Multi-Mission UAV, IGNIS Power Platform, Bio-Inspired Soft Pneumatic Actuator, Bio-Wearable Exosuit) with detailed modal technical specifications and indicative development valuations (explicitly qualified as estimates).
5. **COMPETITIONS (`/competitions`):** Dedicated national competitive benchmark showcase covering NIDAR, Formula Bharat, BAJA SAEINDIA, National RC Car Championship, and Aerothon with learning outcomes and verified documentary evidence qualifiers.
6. **PARTNERSHIPS (`/partnerships`):** Commercial flagship featuring reciprocal value propositions, an interactive Visual Surface Branding Map (BAJA buggy panels, UAV wings, RC car shell, team race suits, digital platforms), 5 collaboration pathways, 4 differentiated sponsorship tiers (Founding, Principal, Associate, Supporting), project-specific sponsorship items, and a formal partnership intake form.
7. **CAREERS (`/careers`):** Student engineering recruitment platform with active division roles (Aerodynamics, Vehicle Design, Precision Fabrication, Embedded Systems, Autonomous Navigation), eligibility criteria, and a modal candidate application flow.
8. **CONTACT (`/contact`):** Institutional coordinates, official mechanical department address, verified email (`teamphoenix@mepcoeng.ac.in`), multi-track inquiry routing, and operational workshop hours.

---

## 4. Getting Started & Development

### Prerequisites
- Node.js (v18.0.0 or higher recommended)
- npm (v9.0.0 or higher)

### Installation
```bash
# Clone or navigate to the project directory
cd "Phoenix Website"

# Install all dependencies
npm install
```

### Local Development Server
```bash
npm run dev
```
The development server will launch at `http://localhost:5173/`.

### Production Build
```bash
npm run build
```
Generates an optimized, minified production distribution in the `dist/` directory.

### Preview Production Build
```bash
npm run preview
```
Previews the production build locally on `http://localhost:4173/`.

---

## 5. Content Management & Future Maintenance

To ensure future student office-bearers can update the website without modifying React components or styling, all data is decoupled into typed configuration files in `src/data/`:

- `src/data/organization.ts`: Update college address, official email, telemetry numbers, and verified ecosystem collaborators.
- `src/data/divisions.ts`: Update division remits, lead domains, and switch the canonical PHOENIX IGNIS charter mode (`ACTIVE_IGNIS_CHARTER_MODE`).
- `src/data/projects.ts`: Add or modify engineering projects, specifications, subsystem checklists, and development valuations.
- `src/data/competitions.ts`: Update competitive participation status, event descriptions, and learning outcomes.
- `src/data/partnerships.ts`: Adjust sponsorship tier deliverables, collaboration pathways, and project-specific sponsorship targets.
- `src/data/careers.ts`: Open or close student recruitment roles, update eligibility requirements, and post new technical descriptions.

For a detailed step-by-step tutorial on maintaining content, see [CONTENT_GUIDE.md](./CONTENT_GUIDE.md).

---

## 6. Institutional Compliance & Non-Negotiables

- **Founding Distinction:** The Mepco SAE Collegiate Chapter was inaugurated on **30 January 2005**. The TEAM PHOENIX identity represents the subsequent multidisciplinary collegiate revival. These milestones are maintained as distinct historical events.
- **Valuation Transparency:** Indicative project valuations (e.g., AGV ₹5,00,000, FPV Perching ₹50,000) are explicitly labeled as internal engineering budget estimates, not commercial quotations.
- **Authentic Assets:** All project imagery represents genuine prototypes, chassis hardware, or CAD renders extracted from the reference archives. No generic AI machinery or fabricated team photographs are utilized.

---
**TEAM PHOENIX // SAEINDIA Collegiate Club**  
*Department of Mechanical Engineering, Mepco Schlenk Engineering College (Autonomous), Sivakasi – 626005*
