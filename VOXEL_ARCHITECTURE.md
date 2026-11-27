# VOXEL ARCHITECTURE — COMMITCRAFT 3D ENGINE

## 1. Shared Lazy-Loaded Scene Architecture

- `WorldCanvas.jsx` is loaded dynamically via `React.lazy` and `<Suspense>` so the semantic HTML portfolio renders immediately without waiting for Three.js bundle parsing.
- Single persistent WebGL `<Canvas>` with `shadows="percentage"` (eliminating `PCFSoftShadowMap` deprecation warnings), `gl={{ powerPreference: 'high-performance', antialias: true }}`, and adaptive `dpr`.
- Automatically detects WebGL support and renders an illustrated fallback when WebGL is unavailable.
- Pauses animation frames when `document.hidden` is true or when `prefers-reduced-motion: reduce` is active.

---

## 2. Graphical Quality Modes

Users can switch between three quality tiers in the World Controls HUD (persisted in `localStorage`):

| Mode | DPR | Shadows | Particle / Cloud Density | Target Hardware |
| :--- | :--- | :--- | :--- | :--- |
| **Cinematic** | `[1, 2]` | Enabled (`percentage`) | Full | Modern Desktop / Apple Silicon |
| **Balanced** (Default) | `[1, 1.5]` | Enabled | Standard | Laptops & Tablets |
| **Performance** | `1` | Disabled | Minimal | Low-power / Battery Saver / Mobile |

---

## 3. Procedural Voxel World & Instancing

- **`VoxelTerrain.jsx`**: Uses `THREE.InstancedMesh` to render a deterministic floating voxel island (grass, dirt, stone strata), voxel trees, cascading turquoise water stream, wooden bridge, and glowing lantern crystals in minimal draw calls.
- **`LivingProjectStructures.jsx`**: Dynamically generates distinct 3D procedural structures from real published backend projects (`projects[]`):
  - **AI / Search / Vision** → Research Laboratory (cyan/amethyst beacon)
  - **Backend / Distributed / Systems** → Server Tower (emerald/blue stack)
  - **Web / Full-Stack** → Architectural Pavilion (warm sandstone/glass)
  - **Developer Tools** → Crafting Workshop (oak/amber anvil)
  Clicking any 3D structure opens its accessible `ProjectModal`!

---

## 4. Two Experience Modes

- **Mode A — Guided Journey (Default)**: Standard smooth scrolling with GSAP ScrollTrigger camera choreography across chapters.
- **Mode B — Explore World**: Interactive free-roam / click-to-travel mode with **World Minimap**, **WASD / Arrow keys**, **OrbitControls**, and an obvious **Exit Explore Mode** button.
