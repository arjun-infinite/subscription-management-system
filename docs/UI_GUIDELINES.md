# Brightloop — UI Guidelines

## 1. Design Direction

Brightloop should look like a premium, professional SaaS application.

Principles:
- **Light theme** — white and subtle neutral surfaces throughout.
- A sophisticated **indigo accent** used consistently for primary actions,
  focus, active navigation and key highlights.
- Clear information hierarchy.
- Consistent spacing, typography and border radii.
- Functional layouts with restrained, purposeful decoration.
- Subtle, meaningful transitions only.

## 2. Avoid

- Dark dashboard themes.
- Excessive gradients, glassmorphism or neon glow.
- Decorative background blobs.
- Unnecessary or decorative animation.
- Oversized cards and headings.
- Inconsistent border radii or shadows.
- Default "generic AI dashboard" styling.

## 3. Colors

Neutral grayscale is the foundation; indigo is the single accent.

- Page background: white.
- Cards and panels: white or near-white neutral.
- Primary text: near-black neutral.
- Secondary text: muted gray.
- Borders: subtle neutral gray.
- Accent (primary): indigo (`--primary`), used for primary buttons, links,
  focus rings, active nav items and key data series.

Status colors communicate meaning and are tuned for a light background:
- Green — successful or paid.
- Amber — pending or attention required.
- Red — overdue, failed or destructive.
- Gray — inactive or neutral.

Do not use color decoratively, and never communicate status by color alone.

## 4. Layout

Use a consistent application shell:
- Sidebar navigation.
- Top header.
- Page title and description.
- Main content area with consistent padding.

Tables and data-heavy screens prioritize readability and useful density.

## 5. Components

Before creating a component, check:

1. `src/components/ui/`
2. `src/components/shared/`
3. `src/components/layout/`
4. The relevant feature folder.

Reuse existing primitives. Do not duplicate buttons, inputs, selects, dialogs,
cards, tables, badges or dropdowns. Extend the shared primitives instead.

## 6. Forms

- Clear labels and validation messages near fields.
- Distinguish required fields.
- Disable submission when appropriate.
- Provide visible success and failure feedback.

## 7. Tables

- Consistent column alignment.
- Useful empty and loading states.
- Statuses easy to scan.
- Avoid unnecessary columns.
- Predictable row actions.

## 8. Responsive Design

All pages work on desktop, tablet and mobile. Avoid horizontal overflow;
tables may use controlled horizontal scrolling.

## 9. Accessibility

- Semantic HTML and accessible labels.
- Sufficient contrast.
- Keyboard support.
- Do not rely on color alone for status.

## 10. Consistency

Consistency matters more than introducing a new visual style per page. Reuse
the same design language and shared components throughout Brightloop.
