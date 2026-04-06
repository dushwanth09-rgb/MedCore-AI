[README.md](https://github.com/user-attachments/files/26513084/README.md)
# MedCore AI — Hospital Intelligence Platform

A single-file, browser-based hospital operations dashboard powered by simulated AI systems. Built with vanilla HTML, CSS, and JavaScript, it provides a comprehensive view of hospital workflows — from patient triage to discharge — through an immersive dark-mode UI.

---

## Features

### Authentication & Access Control
- **Login / Register** gateway with role selection (Physician, Nurse, Admin, Analyst)
- **Biometric scanner simulation** on login — animated radar sweep with step-by-step feedback
- **Digital ID card generator** — auto-generates a staff credential card on sign-in

### Navigation Modules
The sidebar provides access to 12 operational panels:

| Module | Description |
|---|---|
| **Overview** | Live KPI stats — bed occupancy, active patients, OR status, ICU census, wait times |
| **Triage & Intake** | Incoming patient queue with acuity scoring and AI risk assessment |
| **AI Command** | Central AI decision log with real-time reasoning traces |
| **Bed Management** | Bed-level occupancy map with status indicators and discharge flow |
| **Forecasting** | 24h and 48h patient volume forecasts with demand vs. capacity charts |
| **Staff & OR** | Staff allocation, operating room scheduling, and utilization stats |
| **Patient Flow** | End-to-end journey tracking from intake through discharge |
| **Alert Center** | Prioritized alert feed (critical / warning / info) with detail inspector |
| **Digital Twin** | SVG floor-plan blueprint of ICU rooms with live status overlays |
| **Simulation** | Step-through scenario engine — run crisis simulations with a live log |
| **RL Training** | Reinforcement learning reward curve visualization and episode tracker |
| **External Feeds** | Weather, traffic, external hospital network capacity and diversion status |

### UI / UX
- **Crisis Mode** — one-click toggle that shifts the entire color scheme to red, activates a flashing banner, and updates all accent elements
- **Live clock** in the top bar, updated every second
- **Animated stat cards** — color-coded by severity (critical / warn / ok / purple)
- **Chart.js charts** — line, bar, and doughnut charts for forecasts, demand, RL training curves, and department distributions
- **Alert Inspector overlay** — expanded detail view for individual alerts with acknowledgement actions
- **Discharge workflow** — confirm discharge action triggers bed-cleaning protocol with housekeeping notification simulation

---

## Tech Stack

| Layer | Technology |
|---|---|
| Markup | HTML5 |
| Styling | CSS3 (custom properties, grid, flexbox, animations) |
| Logic | Vanilla JavaScript (ES6+) |
| Charts | [Chart.js](https://www.chartjs.org/) via CDN |
| Fonts | Google Fonts — Syne, DM Sans, DM Mono |

No build tools, no frameworks, no dependencies to install.

---

## Getting Started

1. Download `hospital-ai-system.html`
2. Open it in any modern browser (Chrome, Firefox, Edge, Safari)
3. On the auth screen, enter any credentials and select a role
4. Click **ACCESS SYSTEM** to proceed through the biometric scanner
5. Explore the dashboard modules via the left sidebar

> **Note:** All data is simulated. No real patient data is used or stored. The system runs entirely in-browser with no backend.

---

## File Structure

This is a single self-contained file:

```
hospital-ai-system.html
├── <head>        — fonts, meta tags
├── <style>       — all CSS (~800 lines), CSS custom properties for theming
├── <body>
│   ├── #auth-gateway       — login/register screen
│   ├── #bio-scanner-overlay — biometric animation layer
│   ├── #id-modal           — staff ID card generator
│   ├── .topbar             — fixed top navigation bar
│   ├── .sidebar            — module navigation (12 items)
│   ├── .main               — panel container (12 panels)
│   └── <script>            — all JS logic (~1,000 lines)
```

---

## Configuration & Customization

All simulation parameters are defined as JavaScript objects near the top of the `<script>` block:

- **`ecosystem`** — global state object (patient counts, crisis flag, RL episode counter, decision log)
- **`alerts`** — array of alert objects with level, title, location, and description
- **`patients`** — triage queue with acuity scores and AI assessments
- **`beds`** — bed occupancy map by ward
- **`feeds`** — external data feed entries (weather, traffic, nearby hospital status)
- **`hospitals`** — hospital network list with distance and ICU capacity

To change colors, edit the CSS custom properties in `:root`:

```css
:root {
  --accent:   #00c8ff;   /* primary highlight color */
  --critical: #ff4060;   /* alert / crisis color */
  --warn:     #ffaa00;   /* warning color */
  --ok:       #00e897;   /* healthy / online color */
}
```

---

## Screenshots

| State | Description |
|---|---|
| Auth Gateway | Dark login card with biometric scanner animation |
| Overview Panel | 5-column KPI stat row + patient queue + bed map |
| Crisis Mode | Full UI shifts to red accent theme with flashing banner |
| Digital Twin | SVG ICU floor plan with pulsing room status indicators |

---

## License

This project is a UI prototype / demonstration. It is not intended for use in real clinical environments and should not be used with actual patient data.
