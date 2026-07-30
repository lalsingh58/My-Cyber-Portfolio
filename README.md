# Cyber Security Command Center — Portfolio

An immersive, cinematic 3D portfolio built around a "Security Operations Center" theme, for
**Lal Singh Dharmi** — Full Stack Developer & Cybersecurity Researcher.

Built with **Vite + vanilla JavaScript (ES6 modules) + Three.js + GSAP + custom GLSL shaders**.
No UI framework is used — Vite is only the dev server / bundler, matching the brief's tech list
(HTML5, CSS3, JS, Three.js, GSAP, GLSL, EffectComposer, UnrealBloomPass).

## Run it locally

```bash
npm install
npm run dev       # http://localhost:5173
```

Build for production:

```bash
npm run build      # outputs to dist/
npm run preview    # serve the production build locally
```

## Folder structure

```
├── index.html                 # all page markup + SEO/OG/structured data
├── public/
│   ├── icons/                 # favicon + og-cover placeholders (SVG)
│   ├── robots.txt
│   └── sitemap.xml
└── src/
    ├── main.js                 # app entry point — wires everything together
    ├── styles/
    │   ├── main.css             # imports every module below
    │   ├── tokens.css           # colors, type, spacing tokens
    │   ├── utilities.css        # reveal/animation utility classes
    │   ├── overlays.css         # scanlines, vignette, grain, cursor, preloader
    │   ├── navbar.css
    │   ├── hero.css
    │   ├── about.css            # shared terminal-window styling too
    │   ├── techstack.css
    │   ├── arsenal.css
    │   ├── projects.css
    │   ├── timeline.css
    │   ├── achievements.css
    │   └── contact.css
    └── js/
        ├── utils.js             # small shared helpers (debounce, IO helper, etc.)
        ├── preloader.js         # cinematic boot sequence + mini particle scene
        ├── cursor.js            # custom cyber cursor + magnetic buttons
        ├── navbar.js            # scroll state, active-link tracking, mobile menu
        ├── heroScene.js         # full Three.js SOC scene (core, shield, earth,
        │                        # holographic windows, grid floor, bloom, parallax)
        ├── hero.js               # hero entrance animation + typed role text
        ├── about.js              # `whoami` terminal typing sequence
        ├── techstack.js          # hex-grid tech stack data + render
        ├── arsenal.js            # skill cards, animated counters, radar, console log
        ├── projects.js           # project card data + render
        ├── timeline.js           # journey + education timeline data + render
        ├── achievements.js       # trophy room data + render
        ├── contact.js            # fake "encrypt & send" terminal form flow
        └── scrollAnimations.js   # GSAP ScrollTrigger reveals for every section
```

Every section's content lives in its own small JS module as a data array + render
function, so copy, projects, and timeline entries can be edited in one place without
touching markup or animation code.

## Customizing content

- **Resume**: drop your PDF at `public/Lal_Singh_Dharmi_Resume.pdf` (the Hero
  "Download Resume" button already points at that path).
- **Projects**: edit the `PROJECTS` array in `src/js/projects.js`.
- **Tech stack**: edit `STACK` in `src/js/techstack.js`.
- **Cyber Arsenal skills**: edit `DOMAINS` in `src/js/arsenal.js`.
- **Timeline (Journey / Education)**: edit `JOURNEY` / `EDUCATION` in `src/js/timeline.js`.
- **Achievements**: edit `TROPHIES` in `src/js/achievements.js`.
- **Contact links**: edit the `.contact-card` links directly in `index.html`, and update
  the `mailto:` address.
- **Contact form backend**: `src/js/contact.js` currently simulates an encrypted-send
  animation only. Wire it to a real endpoint (Formspree, EmailJS, your own API) inside
  the `submit` handler.

## Performance notes

- The hero scene is fully procedural (no external `.glb`/texture downloads), so first
  paint isn't blocked on asset loading. `GLTFLoader`/`DRACOLoader` are not required as a
  result — swap in real models later by importing them the same way `EffectComposer` is
  imported today, if you want to replace the procedural core/shield with real 3D assets.
- Particle count and mouse-parallax automatically scale down on touch devices
  (`isTouchDevice` in `utils.js`).
- All heavy animation respects `prefers-reduced-motion`.
- Bloom pass uses conservative strength/threshold values tuned for 60 FPS on mid-range
  laptops; lower `UnrealBloomPass` strength in `heroScene.js` further if profiling shows
  frame drops on low-end GPUs.

## Accessibility

- Full keyboard navigation (all nav links, buttons, and the contact form are natively
  focusable; custom cursor is hidden and native cursor restored on touch/keyboard-first
  devices).
- Visible focus states (`:focus-visible`) on every interactive element.
- Respects `prefers-reduced-motion` — the preloader, hero animation, glitch effects,
  radar sweep, and scroll reveals all fall back to instant/static states.

## Deployment

The build output in `dist/` is static — deploy it to Vercel, Netlify, GitHub Pages, or
any static host. Update the canonical URL and Open Graph URLs in `index.html` to match
your final domain.
