# Project Structure

```text
src/
├── animations/         # Reusable Framer Motion variants
├── app/                # Next.js App Router (page.tsx, layout.tsx, globals.css)
├── assets/             # Images, SVGs, static files
├── components/         # React Components
│   ├── layout/         # Structural wrappers (SectionWrapper, CaseStudyLayout)
│   ├── sections/       # Major page sections (Hero, AboutMe, JourneyTimeline, FeaturedProjects)
│   │   └── projects/   # Data configuration files for individual case studies
│   └── ui/             # Reusable primitives (Buttons, Cards, Mockups, ProgressRings)
├── config/             # Global configuration constants
├── constants/          # Static data
├── data/               # Mock data or content APIs
├── providers/          # React Context Providers (Motion, Theme, Lenis, Cursor)
├── services/           # External API integrations
├── styles/             # Additional CSS modules or utility classes
├── types/              # TypeScript interfaces
└── utils/              # Helper functions (cn for Tailwind merge)
```

## Maintenance Guidelines
- **Adding a new section**: Create the section in `src/components/sections/`, wrap it in `SectionWrapper`, and drop it into `app/page.tsx`.
- **Adding a new project**: Create a new `.tsx` file in `src/components/sections/projects/`, define the `CaseStudyConfig`, and pass it to `CaseStudyLayout`.
