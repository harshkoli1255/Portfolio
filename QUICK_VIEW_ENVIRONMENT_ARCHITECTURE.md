# Quick View Environment Architecture (`QUICK_VIEW_ENVIRONMENT_ARCHITECTURE.md`)

## Living Landscape Layers
- **`AtmosphereLayer.jsx`**: Fixed `z-0` backdrop continuously interpolating sky color (`useTransform` over `scrollYProgress`), celestial Sun/Moon arc, drifting `MovingCloud`s, and parallax rolling hills (`hillBackY`, `hillFrontY`).
- **`TownElements.jsx`**: Reusable SVG miniature primitives (`MovingCloud`, `MiniatureHouse`, `StylizedTree`, `StreetLamp`).
- **`SectionEnvironments.jsx`**: Seven connected district bands (`HeroEnvironment`, `GardenEnvironment`, `ProjectDistrict`, `EngineeringDistrict`, `CollaborationBridge`, `LibraryGarden`, `SunsetEnvironment`) positioned cleanly around section boundaries (`pointer-events-none`, `aria-hidden="true"`).
- **Content Layer (`z-10`)**: All reading surfaces remain crisp and unobstructed over the atmospheric world.
