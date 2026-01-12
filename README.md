# HandDraw

HandDraw is a gesture‑controlled virtual drawing board built with **Nuxt 4**, **TypeScript**, and **MediaPipe Hands**.  
Users can draw in the air using their **index finger**, switch tools with **hand gestures**, and interact with a sleek **cyberpunk‑inspired UI** featuring neon accents, glitch effects, and a custom cursor.

This project showcases real‑time computer vision, modular frontend architecture, and creative UI/UX experimentation.

---

## Features

### Air Drawing

Draw directly on the canvas by moving your **index finger** in front of the webcam.

### Gesture‑Based Controls

HandDraw uses custom gesture detection (pure math, no ML training) to trigger actions:

- **Index Up → Draw**
- **Open Hand → Erase**
- **Fist (2s hold) → Clear canvas**
- **Victory ✌️ → Change color (with cooldown)**

All gesture logic lives in `/utils/gestures.ts`.

### Modular Drawing Engine

The drawing system is fully encapsulated in a composable:

- `/composables/useDrawing.ts`
- Handles drawing, erasing, color switching, cursor rendering, cooldowns, and gesture state.

### Real‑time Hand Tracking

Powered by **MediaPipe Hands**, providing fast and accurate 3D hand landmarks.

### Cyberpunk UI

- Neon text effects
- Subtle glitch animation on the title
- Dark gradient background with soft color glows
- Custom cyberpunk cursor (SVG)
- Clean, responsive layout

### Modern Nuxt Architecture

- Components kept clean and declarative
- Logic extracted into composables and utils
- Type‑safe codebase
- Fully client‑side, no backend required

---

## Tech Stack

| Technology          | Purpose                                              |
| ------------------- | ---------------------------------------------------- |
| **Nuxt 4**          | App framework & routing                              |
| **TypeScript**      | Strong typing across gestures, drawing, and UI logic |
| **MediaPipe Hands** | Real‑time hand landmark detection                    |
| **Canvas API**      | Drawing, erasing, and cursor rendering               |
| **SCSS**            | Cyberpunk styling, neon, glitch, gradients           |
| **Custom SVG**      | Cyberpunk cursor design                              |

---

## Installation

```bash
npm install
npm run dev

```

Open the app in your browser and allow webcam access.
