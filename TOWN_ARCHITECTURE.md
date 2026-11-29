# Town Architecture (`TOWN_ARCHITECTURE.md`)

## Spatial World Overview
Tiny Tech Town is rendered inside one persistent React Three Fiber `<Canvas>` (`portfolio/src/experience/ExperienceCanvas.jsx`) on a rounded, layered floating island (`TownTerrain.jsx`).

### Districts & Coordinates
1. **Town Overview (`[0, 0, 0]`)**: Elevated isometric-perspective view of the entire island, clouds, and commuter van.
2. **Builder's Home (`[-9.0, 0, 5.2]`)**: `DeveloperCottage` with beveled cream walls, terracotta gable roof, chimney, bay window with glowing interior, desk, and mailbox.
3. **Project Avenue (`[-2.4..6.15, 0, -3.1..-6.1]`)**: Dynamic `ProjectBuilding`s generated deterministically from admin-selected GitHub projects.
4. **Engineering Workshop (`[10.0, 0, 2.0]`)**: `EngineeringWorkshop` with roof-blue skylight, rotating rooftop gear, and workbench.
5. **Collaboration Bridge (`[0.5, 0, -10.8]`)**: `CollaborationBridge` spanning the flowing river with an open-source connection arc.
6. **Town Library (`[-8.5, 0, -12.5]`)**: `TownLibrary` with tall warm windows and outdoor reading bench.
7. **Sunset Square (`[0, 0, -16.5]`)**: `SunsetSquare` cobblestone plaza with central fountain and four `StreetLamp`s that illuminate as sunset arrives.

## Performance Strategy
- Repeated vegetation (18 trees, 10 bushes, 13 flowers) uses `InstancedMesh` (`TownVegetation.jsx`).
- Architectural walls and gable roofs use cached `ExtrudeGeometry` helpers (`TownMaterials.js`).
- `frameloop` pauses automatically (`'never'`) when `document.hidden` is true and switches to `'demand'` under `prefers-reduced-motion`.
- `WebGLErrorBoundary` + `isWebGLAvailable()` fall back to `TownFallback.jsx` (original SVG town illustration).
