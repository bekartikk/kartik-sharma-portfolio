# Component Architecture

## The Data-Driven Layout Model
To prevent massive DOM bloat and duplicated UI code, complex sections like Featured Projects utilize a Data-Driven Layout Architecture.

### Example: CaseStudyLayout
Instead of hardcoding the problem, solution, metrics, and diagrams into `LifeGuidancePro.tsx`, `AIDesktopAssistant.tsx`, and `PlantDiseaseDetection.tsx`, we built `CaseStudyLayout.tsx`.

1. **Config Object**: Each project defines a `CaseStudyConfig` object containing pure strings, data, and ReactNode slots.
2. **Layout Renderer**: `CaseStudyLayout` ingests this configuration and dynamically renders the layout, ensuring 100% consistency across all case studies.
3. **Future Readiness**: If you want to add a Video Player or Testimonials to all case studies, you simply update `CaseStudyLayout`. All projects immediately inherit the new capability without refactoring.

## UI Primitives
- **Button / MagneticButton**: Core interactive elements.
- **DeviceMockups**: Pure CSS devices (Monitor, Tablet, Mobile, Terminal) that accept `children` to render dynamic content inside the screens.
- **ProgressRing**: SVG-based animated radial progress.
- **ArchitectureFlow**: Node-based animated diagram system.
- **DevelopmentTimeline**: Horizontal, responsive scrollable timeline track.
