# Design system (initial specification)

## Foundations

Dark-first palette: deep black and charcoal surfaces, high-contrast neutral text, electric purple and neon blue as accents. Define semantic tokens for background, surface, border, text, muted text, primary, secondary, success, warning, and danger during Phase 5; validate contrast rather than relying on raw brand colors. Use fluid spacing and a consistent type scale.

## Components

Reusable button, link, card, navigation, dropdown, modal/dialog, form field, input, select, table, pagination, search, filter, toast, skeleton, empty state, and error state. Define variants and interaction states centrally. Avoid duplicate one-off primitives.

## Behavior

Consistent hover/focus/disabled/loading states; keyboard support; reduced-motion variants. Responsive breakpoints and touch target sizing are explicit. Form errors associate with fields. Destructive actions require clear confirmation. Tables adapt to narrow screens without hiding essential data.

Detailed tokens will be established in code and documented as implementation decisions in Phase 5; this specification is not a finished visual design.
