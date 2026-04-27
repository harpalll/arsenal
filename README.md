# Arsenal

A developer portfolio built as an Among Us experience. Navigate The Skeld, complete tasks, and discover projects — all in the style of the game's iconic UI.

## Overview

Arsenal reimagines the traditional developer portfolio through the lens of Among Us. Each section maps to a game mechanic:

- **Hero** — Lobby screen with starfield parallax and animated crewmate
- **About** — Crewmate ID card with education and stats
- **Skills** — Task list with animated checkboxes and progress bars
- **Projects** — Ship rooms (Reactor, Electrical, Navigation, Admin) with detail modals
- **Experience** — Discussion chat log with alternating message bubbles
- **Contact** — Emergency meeting voting panel
- **Footer** — Ejection screen animation
- **404** — Impostor kill sequence

## Tech Stack

| Layer      | Technology                          |
| ---------- | ----------------------------------- |
| Framework  | Next.js 15 (App Router)             |
| Language   | TypeScript (strict)                 |
| Styling    | Tailwind CSS v4                     |
| Animation  | Framer Motion                       |
| Fonts      | Lilita One (display) + Space Mono   |
| Runtime    | Bun                                 |

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) >= 1.0
- Node.js >= 18

### Install & Run

```bash
# Install dependencies
bun install

# Start development server
bun dev

# Build for production
bun run build

# Preview production build
bun start
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with fonts and metadata
│   ├── page.tsx            # Main single-page portfolio
│   ├── not-found.tsx       # 404 impostor kill page
│   ├── globals.css         # Tailwind config + Among Us color tokens
│   └── icon.svg            # Crewmate favicon
├── components/
│   ├── hero/               # Starfield canvas + lobby screen
│   ├── about/              # Crewmate ID card + stats
│   ├── skills/             # Task list with progress animations
│   ├── projects/           # Ship room cards + detail modal
│   ├── experience/         # Chat log timeline
│   ├── contact/            # Voting panel contact form
│   ├── footer/             # Ejection screen
│   └── shared/             # AmongUsPanel, CrewmateSVG, EmergencyButton, Section
└── lib/
    ├── constants.ts        # All portfolio data (resume, projects, socials)
    └── animations.ts       # Framer Motion variants and spring configs
```

## Design Tokens

The portfolio uses a custom Among Us color palette defined as CSS custom properties:

| Token              | Value     | Usage                        |
| ------------------ | --------- | ---------------------------- |
| `--space-dark`     | `#0B0D17` | Page background              |
| `--space-navy`     | `#132043` | Panel backgrounds            |
| `--impostor-red`   | `#C51111` | CTAs, danger, accent         |
| `--visor-cyan`     | `#47FFFC` | Links, highlights, visor     |
| `--panel-beige`    | `#D5B77C` | Comm panel accent            |
| `--emergency-yellow` | `#F7E659` | Warnings, section headings |
| `--crewmate-black` | `#3D474E` | Avatar body color            |

## Deployment

Deploy to Vercel with zero configuration:

```bash
vercel
```

Or connect the GitHub repository to [Vercel](https://vercel.com) for automatic deployments on push.

## License

MIT
