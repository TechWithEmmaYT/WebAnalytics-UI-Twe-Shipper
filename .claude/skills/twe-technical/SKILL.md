---
name: twe-technical
description: Build UI in the TechWithEmma Technical style. Use whenever you create or change React UI in a project that has the TWE Technical kit installed (components/ui with the Technical skins and its theme in globals.css).
---

# TWE Technical style

Technical is "spec-sheet precise": mono labels, dense controls, hairline and dashed rules and small square corners, like Vercel, Linear and good developer docs.

## Rules

- Use the components in `components/ui` (Button, Badge, Input, Textarea, Checkbox, Switch, Tabs, Card, Alert, Avatar, Progress, Table). Do not restyle them with one-off colors.
- Colors only come from theme tokens. The page is monochrome; color is for status (emerald, amber, destructive) and the single primary action.
- Metadata is mono: eyebrows, labels, IDs, timestamps and table heads use `font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground`.
- Dense: body `text-[13px]`, controls 32px tall, card padding `p-5`, numbers `tabular-nums`.
- Structure with lines: `border-border` hairlines, `border-dashed` for secondary dividers, and optional grid backgrounds (`bg-[linear-gradient(...)]` 1px lines). No shadows.
- Corners are small: 6px controls, 8px cards. No pills.
- Show the machine: code snippets, keyboard shortcuts (Kbd), status dots, version numbers and logs are part of the design.
- Dark mode works through the `.dark` class and is a first-class mode for this style.

## Patterns

- Hero: mono eyebrow with a version tag, a tight sans headline, a terminal or code card beside it.
- Features: a grid of bordered cells sharing hairlines, each with a mono label and a small diagram.
- Pricing: a comparison table with mono heads and checkmarks; plans as columns, not floating cards.
- Dashboards: dense tables with dashed rows, status badges and tabular numbers.
