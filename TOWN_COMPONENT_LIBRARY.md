# Town Component Library (`TOWN_COMPONENT_LIBRARY.md`)

## 3D World Components (`portfolio/src/world/`)
- **Terrain (`world/terrain/TownTerrain.jsx`)**: Rounded floating island meadow, layered soil base, perimeter hills, winding `TubeGeometry` roads, and flowing translucent river.
- **Vegetation (`world/vegetation/TownVegetation.jsx`)**: `InstancedMesh` stylized trees, bushes, and flowers with subtle wind sway.
- **Landmarks (`world/buildings/TownLandmarks.jsx`)**:
  - `DeveloperCottage`: Terracotta gable roof, chimney, picket fence, mailbox, outdoor bench, and bay window revealing a miniature desk, glowing monitor, and potted plant.
  - `EngineeringWorkshop`: Roof-blue workshop with rotating golden gear, outdoor workbench with dual monitors, server rack with status LEDs, and database cylinder.
  - `CollaborationBridge`: Timber-and-stone bridge over the river with flanking collaboration pavilions and animated open-source connection arc.
  - `TownLibrary`: Honey-stone library with arched entrance, tall windows with visible book shelves, and outdoor reading bench with stacked books.
  - `SunsetSquare`: Cobblestone plaza with central fountain, decorative benches, 4 `StreetLamp`s, and flanking warm-lit cottages.
- **Project Buildings (`world/buildings/ProjectBuilding.jsx`)**: Deterministic `ResearchLab`, `SoftwareStudio` (`pavilion`), `InfrastructureCenter` (`tower`), `DeveloperWorkshop`, `DataVault`, and `ProjectOutpost` buildings.
- **Atmosphere (`world/props/TownAtmosphere.jsx`)**: Drifting clouds and miniature commuter van on a `CatmullRomCurve3` road loop.

## UI & Motion Components (`portfolio/src/components/`)
- `Navbar.jsx` (`harsh.world`), `TownMap.jsx` (interactive SVG map), `ScrollIndicator.jsx`, `TownFallback.jsx`, `ProjectModal.jsx`, and split editorial sections (`HeroSection.jsx`, `AboutSection.jsx`, `ProjectsSection.jsx`, `SkillsSection.jsx`, `OpenSourceSection.jsx`, `BlogSection.jsx`, `ContactSection.jsx`).
