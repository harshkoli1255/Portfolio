# Anti-AI Design Audit — Tiny Tech Town V9

## Removed AI-Style Decorations & Labels
1. **Sparkle Icons Replaced with Functional Icons**:
   - `portfolio/src/components/studio/StudioFallback.jsx`: Removed `Sparkles` (`#FF8800`) → replaced with `Compass` (`#244C3C`).
   - `portfolio/src/components/sections/JourneySection.jsx`: Removed `Sparkles` → replaced with `Award` (`#244C3C`).
   - `portfolio/src/components/sections/AboutSection.jsx`: Removed `Sparkles` → replaced with `Compass`.
   - `portfolio/src/components/quickview/previews/ProjectFallbackPreview.jsx`: Removed `Sparkles` → replaced with `Code2`.
   - `portfolio/src/components/quickview/previews/RAGPreview.jsx`: Removed `Sparkles` → replaced with `BookOpen`.
2. **Artificial Developer Labels Removed**:
   - `portfolio/src/components/quickview/QuickViewIllustrations.jsx`: Replaced `>_ workstation.tsx` (`Terminal` + `workstation.tsx`) with `Developer Studio`.
3. **Constant Pulsing Removed**:
   - `portfolio/src/components/HeroSection.jsx` & `portfolio/src/components/quickview/QuickViewPortfolio.jsx`: Removed `animate-ping` on the status dot while keeping the static `#2E7D32` green indicator.
4. **Human Copy Refinement**:
   - `portfolio/src/data/profileData.js`: Replaced `"with a passion for building reliable software"` with `"focused on building reliable software"`.
