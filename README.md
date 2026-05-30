# CareSense Mirror — Caregiver Observation & Pattern Tracking

CareSense Mirror is a mobile-first web app for caregivers of non-verbal or minimally verbal individuals — including people with autism, cerebral palsy, acquired brain injuries, dementia, and other conditions that affect self-expression. It helps caregivers log behavioral signals, discover patterns over time, and hand off care shifts with clarity.

> **Safety notice:** CareSense Mirror is an observation and documentation tool. It does not provide diagnosis, medical advice, or emergency services. Always follow the person's care plan and contact qualified medical professionals when needed.

## What the App Does

Caregivers use CareSense Mirror to build a living record of how a person communicates through behavior and body language. Every observation is timestamped and categorized. Over time the app identifies recurring patterns — "when X happens, Y signal appears" — so the whole care team can respond consistently, even across shift changes.

### Core Features

- **Observation Logging** — 5-step guided intake capturing facial signs, eye signs, breathing patterns, sounds, body tension, skin temperature changes, alertness level, environment factors, recent events, caregiver actions taken, and outcome (improved / no change / worse / not sure)
- **Red Flag System** — mark high-priority observations with type classification; red flag alerts are surfaced prominently on the dashboard and in every handoff summary
- **Signal Dictionary** — searchable reference of 40+ pre-defined observable signals organized by body system
- **Pattern Finder** — automatic detection of recurring patterns: signal-after-event, effective comfort actions, environmental triggers, and newly emerging patterns — with confidence levels (strong / moderate / low / new) and occurrence counts
- **Comfort Plans** — step-by-step response playbooks tied to specific trigger signals, with configurable wait times and escalation instructions
- **Care Event Log** — quick logging of feeding, medication, repositioning, therapy, sleep, and other routine events with timestamps
- **Timeline View** — chronological view of all observations and care events, filterable by date range or red flags
- **Shift Handoff Summary** — auto-generated shift summary showing key observations, red flags, what helped, and what didn't
- **Care Team Notes** — free-text notes categorized as general, signal, comfort, medical, environment, or shift handoff
- **Person Profile** — stores name, age range, condition notes, communication ability, mobility, known sensitivities, preferred comfort actions, and emergency contacts
- **Dark mode** — designed for long shift use in varied lighting

### App Screens

| Screen | Purpose |
|--------|---------|
| Home Dashboard | Today's summary, quick actions, last observation, recent patterns, red flag alerts |
| New Observation | 5-step guided signal logging |
| Care Event Log | Log feeding, meds, repositioning, sleep, therapy, etc. |
| Timeline | Chronological observation and event history |
| Signal Dictionary | Reference library of all observable signals |
| Pattern Finder | Auto-detected recurring behavioral patterns |
| Comfort Plans | Step-by-step response playbooks |
| Red Flags | All high-priority observations in one view |
| Care Team Notes | Shared notes across the care team |
| Handoff Summary | Shift-change communication document |
| Profile | Person profile and care details |
| Settings | Dark mode, preferences |

## Who It's For

- **Family caregivers** of non-verbal children or adults with autism, cerebral palsy, ABI, dementia, or other complex conditions
- **DSPs and professional home caregivers** needing structured, consistent shift documentation
- **Special education teachers and paras** tracking behavioral signals and intervention responses in the classroom
- **Behavior specialists and SLPs** who want caregivers to log consistent observation data between sessions
- **Nurses and care coordinators** managing individuals with complex communication needs

## Tech Stack

- React 18 + TypeScript
- Vite
- React Router v6
- Lucide React (icons)
- Tailwind CSS
- localStorage-based persistence (no account or internet required)

## Getting Started

```bash
pnpm install
pnpm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Building for Production

```bash
pnpm run build
```

Output goes to `dist/`. Deploy to any static host (Vercel, Netlify, Cloudflare Pages). No environment variables required.

## Pricing

| Plan | Price | Who It's For |
|------|-------|-------------|
| Personal | $9/month | 1 caregiver, 1 care recipient profile |
| Care Team | $27/month | Up to 5 caregivers sharing one care recipient profile, handoff summaries, team notes |

## Safety Notice

CareSense Mirror is a caregiver documentation and pattern-tracking tool. It does not provide diagnosis, medical advice, treatment recommendations, or emergency services. If symptoms are severe, new, unusual, or concerning, follow the person's care plan and contact a qualified medical professional or emergency services immediately.

## License

Proprietary — AI Microtech Link. All rights reserved.
