# Krushnarajsinh Chudasama — Portfolio Website (Midnight v2 & 3D Interactive Edition)

A high-prestige, production-grade personal portfolio website for **Krushnarajsinh Chudasama** — Co-Founder & Chief Developer of [Younglancers](https://krushuchudasama03.github.io/Younglancers/), AI Architect, builder of **FocusForge**, **CivilAssist AI**, and **Sentinel Shield AI**, competitive debater, and proud heir to the historic **Raa Chudasama** legacy of Sorath.

---

## ✦ Key Features & Architectural Highlights

- **Daylight Light Mode by Default**:
  - The website opens in high-contrast luxury daylight mode on initial entry (`[data-theme="light"]`), featuring warm marble paper, crisp champagne accents, and luminous glass surfaces.
  - Smooth nocturnal toggle button with Sun/Moon icons, persisting seamlessly in `localStorage`.

- **Liquid Glass & 3D Precision Metal Buttons**:
  - Direct implementation of shadcn `liquid-glass-button` and `MetalButton`:
    - **Liquid Glass Pills**: Specular chamfered borders, multi-layer inset box-shadows, and SVG turbulence displacement refraction (`#container-glass`).
    - **Precision Metal Buttons**: Multi-layered metallic chamfer gradients, inner bevel, tactile pressed physics, and specular shine sweep animation.
  - React/TypeScript component available in `/components/ui/liquid-glass-button.tsx`.

- **3D Sushi Conveyor Belt (Kaiten Belt Loop)**:
  - Inspired by `@dhxwhy/components/sushi-conveyor-menu` on 21st.dev.
  - Continuous 3D stadium conveyor loop featuring color-coded rotating ceramic/glass platters.
  - Carries real project screenshots, status badges, tech chips, and live URLs (`focusforge.png`, `sentinel-shield.png`, `civilassist.png`, `younglancers.png`, `jarvis-viewer.png`, `cyber-shield-deck.png`).
  - **Inertia Physics**: Hovering gently eases the belt to a pause; dragging or swiping scrubs the conveyor with momentum and deceleration coasting.
  - **Project URL Inspector**: Clicking any platter opens a dedicated drawer/modal with full screenshot, descriptions, and one-click "Launch Project URL ↗" and "Copy URL" actions.

- **Syntra 3D Isometric Systems Hub**:
  - Inspired by `@clevision/components/syntra-hero` on 21st.dev.
  - 5-stage interactive workflow architecture pipeline:
    1. *Multi-Modal Ingestion* (MediaPipe, vocal synthesis tokens)
    2. *Heuristic AI & Neural Compute* (FastAPI, PyTorch, PyOpenGL 3D kinematics)
    3. *Zero-Knowledge Defense Vault* (WebCrypto API, client-side entropy)
    4. *Global Serverless Resilient Mesh* (Vercel Edge, sub-50ms cold starts)
    5. *Shipped Commercial Deliverables* (FocusForge, CivilAssist, Younglancers, Sentinel Shield)
  - Cards dynamically fan out in 3D isometric perspective on hover/tab selection with live telemetry fill meters.

- **3D Curved Cylinder Heroes (Tilted Grid)**:
  - **Project Screenshot Hero**: Real screenshots curve in 3D around the inside of a cylinder, flattening at the center and fading smoothly into the edges via 16 vertical facets per tile.
  - **Personal Photos 3D Hero**: Krushnaraj's personal moments and heritage portraits (`krushnaraj-car.jpg`, `krushnaraj-rock.jpg`, `krushnaraj-ocean.jpg`, `father-indravijaysinh.jpg`, `raa-chudasama-emblem.jpg`) stream around a 3D cylinder.

- **Adaptive Custom Cursor (Desktop Trackpad & Mobile Friendly)**:
  - Dual-tier cursor with a zero-lag focal point dot and a fluid lerp trailing glass ring.
  - Dynamic magnetic hover expansion over buttons, links, and cards.
  - Morphing badges (`VIEW`, `3D`, `DRAG`).
  - **Coarse Pointer Detection**: Automatically hidden on mobile phones and touchscreen tablets, ensuring native mobile touch gestures and scrolling are 100% natural and fluid.

- **Monumental Editorial Typography & Palette**:
  - `Cinzel` display serif headers, `Inter` interface sans, and `JetBrains Mono` code tags.
  - 4-way dynamic accent switcher: **Champagne Gold** (`#d9b77e`), **Moonstone** (`#a9bdeb`), **Amethyst** (`#bba5ee`), and **Aurora** (`#8fd6c1`).

---

## ✦ React, shadcn/ui & Tailwind Integration

The repository includes ready-to-use TypeScript components in `/components/ui`:

```
/components/ui/
  ├── liquid-glass-button.tsx  (LiquidButton, MetalButton, GlassFilter)
  └── tilted-grid-hero.tsx      (TiltedGridHero 16-slice 3D cylinder component)
/lib/
  └── utils.ts                  (cn helper using clsx + tailwind-merge)
```

### Setup Instructions for React / Next.js Projects
If using these components in a Next.js or Vite React project:

1. **Initialize shadcn / Tailwind**:
   ```bash
   npx shadcn@latest init
   ```

2. **Install Required NPM Dependencies**:
   ```bash
   npm install @radix-ui/react-slot class-variance-authority clsx tailwind-merge lucide-react
   ```

3. **Why `/components/ui` matters**:
   The `/components/ui` convention is the standardized directory for reusable, atomic UI primitives in modern design systems (shadcn, Radix). It keeps low-level interactive elements decoupled from domain-specific page sections.

---

## ✦ Project Structure

```
├── assets/
│   ├── css/
│   │   └── style.css            # Midnight v2 + Light mode + 3D Conveyor + Liquid buttons
│   ├── js/
│   │   ├── custom-cursor.js     # Touch-adaptive fluid cursor
│   │   ├── sushi-conveyor.js    # 3D Kaiten conveyor belt loop & inspector modal
│   │   ├── photos-hero.js       # 16-slice 3D curved cylinder photo reel
│   │   ├── project-hero.js      # 16-slice 3D curved cylinder project screenshot reel
│   │   ├── syntra-core.js       # Syntra 5-stage isometric systems hub
│   │   ├── tilt-3d.js           # Compositor 3D pointer tilt physics
│   │   ├── grid-threads.js      # Celestial canvas & harmonic thread grid
│   │   ├── audio-player.js      # Anthem audio player with equalizer
│   │   └── main.js              # Theme manager, palette, and command palette
│   ├── img/
│   │   ├── projects/            # Real shipped project screenshots
│   │   │   ├── civilassist.png
│   │   │   ├── cyber-shield-deck.png
│   │   │   ├── focusforge.png
│   │   │   ├── jarvis-viewer.png
│   │   │   ├── sentinel-shield.png
│   │   │   └── younglancers.png
│   │   └── ...                  # Personal portraits & heritage seals
├── components/
│   └── ui/
│       ├── liquid-glass-button.tsx
│       └── tilted-grid-hero.tsx
├── lib/
│   └── utils.ts
├── demos/                       # Live in-browser interactive demos
└── index.html                   # Production portfolio entry point
```

---

© 2026 Krushnarajsinh Chudasama. Built with passion, precision, and monumental ambition.
