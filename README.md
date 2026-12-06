# GenZip: Level Up at 18

Interactive MVP web application for the **Designing for Inclusion (DEI)** initiative in collaboration with **JazzWorld** and **FAST-NUCES Islamabad**.

## Running the Application

```bash
npm.cmd install
npm.cmd run dev
```

Open `http://localhost:5173/` in your browser.

> On Windows PowerShell, use `npm.cmd` if script execution policy blocks `npm`.

## Production Type-Check & Build

```bash
npm.cmd run build
```

## Implemented Experiences & Modules

- **Demo Entry & Switcher:** Instant access via **Explore Demo** with no registration required, plus a top-bar switcher between **Youth App** and **Org / Admin**. State persists in `localStorage` with a **Reset** button.
- **Youth Home (`Home`):** Overview cards, fixed-rule matched opportunities, progress summary, quick access to all 5 modules, and activity announcements.
- **Hunar Exchange (`Hunar`):** Skill-exchange marketplace across 10 categories, skill listing form, request/accept/decline/complete flows, credit dashboard, and verified skills portfolio.
- **Pehla Qadam (`Explore`):** 8 realistic 2–6 week paid project listings with search, filters (category, payment, location, arrangement), fixed-rule eligibility checks (no AI), application tracking, and withdrawal.
- **Agla Qadam (`My Journey`):** Visual career pathway, completed & ongoing projects, ratings, achievement badges, and unlocked/locked repeat and part-time opportunities.
- **Safar:** Accessible from Home and project details; displays transport allowance balance, Karachi hybrid breakdown (8 office days × PKR 400 = PKR 3,200), office-day journey check-off, and commute filters.
- **Hisaab:** Simulated own-name youth wallet with dynamic **Spend / Save / Transport** percentage splits, transaction history, and simulated payout controls.
- **Organisation & Admin Dashboard (`Org / Admin`):** 100-participant pilot overview, partner organisation management & verification, project creation, application status management, and 3-KPI pilot monitoring & analytics.
