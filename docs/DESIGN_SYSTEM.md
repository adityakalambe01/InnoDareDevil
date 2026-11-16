# Design system (initial specification)

## Foundations

Dark-first palette: deep black and charcoal surfaces, high-contrast neutral text, electric purple and neon blue as accents. The initial CSS defines semantic background/foreground, accent gradients, focus states, and responsive typography. Validate contrast rather than relying on raw brand colors. Use fluid spacing and a consistent type scale.

## Components

Reusable button, card, badge, native disclosure dropdown, modal/dialog, form input/select/textarea, semantic table, pagination, search field, toast provider, skeleton, empty state, and error state live under `src/components/ui`. Define variants and interaction states centrally. Avoid duplicate one-off primitives.

## Behavior

Consistent hover/focus/disabled/loading states; native keyboard-operable disclosure/dialog elements; reduced-motion variants. Responsive breakpoints and touch target sizing are defined. Form errors associate with fields. Destructive actions require clear confirmation. Tables scroll horizontally on narrow screens without hiding essential data.

Initial controls are implemented; a full keyboard and contrast audit remains a release task.

Detailed tokens will be established in code and documented as implementation decisions in Phase 5; this specification is not a finished visual design.
