# Goku Transformation Simulator
<img width="1440" height="795" alt="Screenshot 2026-08-23 at 02 58 16" src="https://github.com/user-attachments/assets/c89f857a-9fbb-4641-85a8-4483b8678c3c" />

<p align="center">
  <img src="./client/public/assets/energy-mark.png" width="104" alt="Energy simulator emblem" />
</p>

<p align="center">
  <strong>A cinematic, single-page transformation ritual built with vanilla web technologies.</strong><br />
  Cycle through eight iconic-inspired power states, watch the field ignite, and track the kinetic reading in real time.
</p>

<p align="center">
  <a href="#features">Features</a> ·
  <a href="#technology">Technology</a> ·
  <a href="#run-locally">Run locally</a> ·
  <a href="#deploy-on-vercel">Deploy on Vercel</a>
</p>

<p align="center">
  <img src="https://skillicons.dev/icons?i=html,css,ts,vite,vercel,git,github" alt="HTML, CSS, TypeScript, Vite, Vercel, Git and GitHub technology icons" />
</p>

---

## Energy field overview

The simulator places a hand-crafted anime key-art fighter in a cinematic observatory HUD. One command advances the fighter through the full form sequence, animating the power reading, character art, aura palette, particles, ambient field, and combat atmosphere together.

| System | Implementation |
| --- | --- |
| Transformation cycle | Eight ordered states, including Ultra Instinct, driven by a modular `GokuForm` data model. |
| Character treatment | Dedicated transparent character artwork per form, with image-driven hair, silhouette, and colour changes. |
| Energy effects | Layered CSS aura flames, expanding shock rings, visual flashes, sparks, embers, wind, and dense particle bursts. |
| Interaction | Button and keyboard command support, transformation lockout, animated power counter, and reduced-motion support. |
| Responsive UI | Fullscreen desktop and mobile observatory layouts with adaptive power instrumentation. |

## Features

The sequence starts from **Base Goku**, progresses through Super Saiyan, Super Saiyan 2, Super Saiyan 3, Super Saiyan God, Super Saiyan Blue, SS Blue Kaioken, and Ultra Instinct, then returns to the baseline state. Each form has an individual reading, character render, aura treatment, and visual effect profile.

The interface is framework-free at runtime. The transformation engine is written in TypeScript and uses classes for state, particles, aura state, power animation, and event handling.

## Technology

<p>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" />
</p>

The production experience uses **vanilla HTML, CSS, and TypeScript**. Vite handles local development and static production bundling. All deployable imagery is held under `client/public/assets`, making the repository self-contained for static hosts such as Vercel.

## Project structure

```text
.
├── client/
│   ├── public/assets/       # Background, emblem, aura, and character art
│   ├── index.html          # Single-page game shell
│   └── src/
│       ├── main.ts         # Forms, state machine, particles, input, counters
│       └── style.css       # Observatory UI, auras, responsive effects
├── vercel.json             # Static Vercel deployment configuration
└── package.json
```

## Run locally

Use Node.js 20+ and pnpm 10+.

```bash
pnpm install
pnpm dev
```

Open the local URL reported by Vite. Use the **Transform** command or press <kbd>Space</kbd> to advance to the next form.

## Validate and build

```bash
pnpm run check
pnpm run build:vercel
```

The Vercel build writes the static site to `dist/public`.

## Deploy on Vercel

1. Import this GitHub repository in the [Vercel dashboard](https://vercel.com/new).
2. Vercel will read `vercel.json` and use `pnpm run build:vercel` automatically.
3. Confirm that the output directory is `dist/public`, then deploy.

No environment variables, API routes, database, or server process are required. The game is a self-contained static deployment.

## Credits and project note

### Maintainer

<p>
  <a href="https://github.com/Samarssj">
    <img src="https://github.com/Samarssj.png?size=96" width="48" height="48" alt="Samarssj" style="border-radius: 50%; vertical-align: middle;" />
  </a>
  <strong>&nbsp;Samarssj</strong> — Creator and maintainer
</p>

This is an unofficial fan-made transformation simulator. The visual experience uses custom generated key-art assets and original interface/effect code; it is not affiliated with, endorsed by, or an official product of Toei Animation, Shueisha, or the Dragon Ball rights holders.

---

<p align="center">Built as a cinematic field-terminal experiment for anime transformation fans.</p>
