# Design System

## Philosophy
The AI Portfolio design system is built on the principles of **Deep Space, Elegant AI, and Luxury Technology**. It strictly avoids visual clutter, neon cyberpunk tropes, and generic layouts.

## Color Tokens
- **Deep Space**: `#030712` - The primary background. Evokes depth and infinity.
- **Electric Blue**: `#00C3FF` - Used for primary accents, technological highlights, and interactive elements.
- **Royal Purple**: `#7B61FF` - Used for AI-specific gradients, secondary highlights, and depth.
- **Success Emerald**: `#10B981` - Semantic color for positive metrics, accuracy, and completion.
- **Warning Amber**: `#F59E0B` - Semantic color for challenges, problems, or pending states.

## Typography
- **Primary/Display**: `Inter` or `Space Grotesk`. Used for massive hero titles and numeric displays.
- **Body**: `Inter`. Used for readability and clean paragraphs.
- **Mono**: System mono for badges, terminal mockups, and technical labels.

## Glassmorphism (GlassPanel)
All major containers utilize a unified `GlassPanel` component to ensure consistent depth:
- Background: `bg-white/5` (or varied based on context).
- Border: `border border-white/10`
- Blur: `backdrop-blur-md` or `backdrop-blur-lg`

## Motion & Micro-interactions
- **Springs over Easing**: UI elements should bounce naturally into place using Framer Motion springs (`stiffness: 100`, `damping: 15`).
- **Magnetic Targets**: Primary CTAs utilize `MagneticButton` to pull toward the cursor, increasing clickability and playfulness.
- **Accessibility**: All animations check `useReducedMotion()` to instantly disable parallax and heavy 3D transformations for users with vestibular disorders.
