# Goku & Vegeta Transformation Simulator
<img width="1437" height="803" alt="Screenshot 2026-08-23 at 14 53 48" src="https://github.com/user-attachments/assets/e720dd85-6238-4de9-9859-604fd78f689a" />


<p align="center">
  <img src="./client/public/assets/energy-mark.png" width="104" alt="Energy simulator emblem" />
</p>

<p align="center">
  <strong>A cinematic, single-page Saiyan transformation ritual built with vanilla web technologies.</strong><br />
  Choose Goku or Vegeta, cycle a researched nine-form roster, and watch character art, aura identity, particles, and kinetic readings transform together.
</p>

<p align="center">
  <a href="#form-rosters">Form rosters</a> ·
  <a href="#controls">Controls</a> ·
  <a href="#technology">Technology</a> ·
  <a href="#run-locally">Run locally</a> ·
  <a href="#deploy-on-vercel">Deploy on Vercel</a>
</p>

<p align="center">
  <img src="https://skillicons.dev/icons?i=html,css,ts,vite,vercel,git,github" alt="HTML, CSS, TypeScript, Vite, Vercel, Git and GitHub technology icons" />
</p>

---

## Energy field overview

The simulator stages one active Saiyan at the centre of a cinematic observatory HUD, with the alternate fighter waiting at the right before a character switch. A dedicated **Character Select** control uses a 3D cylinder turn to exchange the two fighters; the active fighter retains a complete form rail, animated power counter, energy field, and transform command.

| System | Implementation |
| --- | --- |
| Dual-character roster | Typed Goku and Vegeta data models, each with an ordered nine-state transformation cycle. |
| Character switching | A right-side staged opponent preview and a 3D cylinder animation preserve the active fighter’s centre-stage priority. |
| Character treatment | Form-specific transparent key art drives hair, silhouette, costume, and colour distinctions. |
| Energy effects | CSS aura fields, layered flame motion, flashes, sparks, embers, wind, and adaptive particle bursts. |
| God aura correction | The crimson Super Saiyan God flame frame is layout-aligned around Goku’s stationary silhouette at desktop and mobile sizes. |
| Responsive UI | Fullscreen desktop and mobile observatory layouts with adaptive HUD density and reduced-motion support. |

## Form rosters

### Goku

| Order | Form | Visual anchor |
| ---: | --- | --- |
| 01 | Base Goku | Black hair and calm breathing field. |
| 02 | Super Saiyan | Golden hair and solar aura. |
| 03 | Super Saiyan 2 | Sharper gold spikes and electrical activity. |
| 04 | Super Saiyan 3 | Long golden mane and wind-shear field. |
| 05 | Super Saiyan 4 | Wild dark hair, crimson fur, tail, and primal crimson energy. |
| 06 | Super Saiyan God | Short crimson hair and centred ember-flame aura. |
| 07 | Super Saiyan Blue | Cyan hair and stable blue energy waves. |
| 08 | SS Blue Kaioken | Blue hair with a separate crimson Kaioken overdrive layer. |
| 09 | Ultra Instinct | Silver hair with silver, blue, and violet divine energy. |

### Vegeta

| Order | Form | Visual anchor |
| ---: | --- | --- |
| 01 | Base Vegeta | Black widow’s-peak hair and battle armour. |
| 02 | Super Saiyan | Upright golden hair and amber ki. |
| 03 | Super Saiyan 2 | Sharper gold silhouette and blue lightning. |
| 04 | Super Saiyan 3 | Long golden mane and pronounced brow ridge. |
| 05 | Super Saiyan 4 | Crimson fur, dark hair, tail, white gloves, and boots. |
| 06 | Super Saiyan God | Lean crimson-haired divine form with red ember energy. |
| 07 | Super Saiyan Blue | Cyan hair and blue flame aura. |
| 08 | Super Saiyan Blue Evolved | Royal-blue energy surge and denser star-glint field. |
| 09 | Ultra Ego | Tyrian-purple hair and destroyer-inspired purple overdrive. |

## Controls

| Input | Result |
| --- | --- |
| **Initiate Next Form** | Advances the active character to the next transformation. |
| <kbd>Space</kbd> | Advances the active character to the next transformation. |
| **Character Select** | Switches between Goku and Vegeta through the 3D cylinder transition. |
| <kbd>C</kbd> | Switches the active character. |

## Technology

<p>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" />
</p>

The production experience uses **vanilla HTML, CSS, and TypeScript**. Vite handles local development and static production bundling; no React runtime, database, server process, or external framework is required by the live game.

## Project structure

```text
.
├── client/
│   ├── public/assets/       # Arena, aura, emblem, and character art
│   ├── index.html          # Single-page game shell and controls
│   └── src/
│       ├── main.ts         # Typed rosters, game state, particles, inputs, counters
│       └── style.css       # Observatory UI, form auras, cylinder transition, responsive rules
├── vercel.json             # Static Vercel deployment configuration
└── package.json
```

## Run locally

Use Node.js 20+ and pnpm 10+.

```bash
pnpm install
pnpm dev
```

Open the URL reported by Vite. Start with Goku at centre and Vegeta staged at the right, use **Character Select** to swap combatants, and use the transform command or <kbd>Space</kbd> to advance the active roster.

## Validate and build

```bash
pnpm run check
pnpm run build:vercel
```

The Vercel build writes the static site to `dist/public`.

## Deploy on Vercel

1. Import this GitHub repository in the [Vercel dashboard](https://vercel.com/new).
2. Vercel reads `vercel.json` and runs `pnpm run build:vercel`.
3. Confirm that the output directory is `dist/public`, then deploy.

## Credits and project note

### Maintainer

<p>
  <a href="https://github.com/Samarssj">
    <img src="https://github.com/Samarssj.png?size=96" width="48" height="48" alt="Samarssj" style="border-radius: 50%; vertical-align: middle;" />
  </a>
  <strong>&nbsp;Samarssj</strong> — Creator and maintainer
</p>

This is an unofficial fan-made transformation simulator. The visual experience uses custom key-art assets and original interface/effect code; it is not affiliated with, endorsed by, or an official product of Toei Animation, Shueisha, or the Dragon Ball rights holders.

---

<p align="center">Built as a cinematic field-terminal experiment for anime transformation fans.</p>
