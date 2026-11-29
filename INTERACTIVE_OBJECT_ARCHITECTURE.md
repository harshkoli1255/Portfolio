# Interactive Object Architecture (`INTERACTIVE_OBJECT_ARCHITECTURE.md`)

## Shared 3D Interaction System (`portfolio/src/world/interiors/RoomFurniture.jsx`)
- `InteractiveProp`: Wraps interactive room objects with React Three Fiber `onPointerOver`, `onPointerOut`, `onClick`, smooth hover scale interpolation (`1.0 -> 1.07`), and pointer cursor feedback.
- **Keyboard-Accessible HTML Equivalents**:
  - **Developer Studio (`AboutSection.jsx`)**: `Computer`, `Notebook`, `Bookshelf`, and `Noticeboard` buttons synchronized with the 3D monitors, notebook, bookshelf, and noticeboard.
  - **Project Avenue (`ProjectsSection.jsx` + `ProjectExhibitionRoom.jsx`)**: Clicking any 3D `ProjectBuilding`, exhibition monitor, or HTML project card opens `ProjectModal.jsx`.
  - **Engineering Workshop (`SkillsSection.jsx` + `EngineeringWorkshopRoom.jsx`)**: Clicking 3D workbench/server-rack/processor modules or HTML category cards highlights the corresponding real skill group.
  - **Collaboration HQ (`CollaborationHQRoom.jsx` + `OpenSourceSection.jsx`)**: Repository workstations link to the corresponding OpenTelemetry PRs alongside the HTML contribution timeline.
  - **Town Library (`TownLibraryRoom.jsx` + `BlogSection.jsx`)**: Colored books map to published articles when available, with a clean empty state otherwise.
  - **Post Office (`PostOfficeRoom.jsx` + `ContactSection.jsx`)**: Animated envelope slides into the mail cubby only after a genuine backend `200` submission.
