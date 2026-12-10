# Design system

Styling uses Tailwind CSS 4 configured in CSS. [`src/index.css`](../../src/index.css)
holds the theme (`@theme`), the semantic tokens and the few custom classes; there
is no `tailwind.config.js`.

## Semantic color tokens

Each token has a light and a dark value. The `.dark` class on `<html>` swaps the
values, so a component writes one class and no `dark:` variant.

| Utility suffix   | Use for                                              | Replaces (light / dark)       |
| ---------------- | ---------------------------------------------------- | ----------------------------- |
| `canvas`         | Page background                                      | —                             |
| `surface`        | Cards, panels, dialogs                               | `white` / `slate-800`         |
| `surface-subtle` | Inset fills, tracks, chips, hover on a card          | `gray-50`–`100` / `slate-700` |
| `surface-strong` | Hover on a subtle fill, progress tracks              | `gray-200` / `slate-600`      |
| `field`          | Inputs, selects, the selected segment of a track     | `white` / `slate-700`         |
| `line`           | Default borders and dividers                         | `gray-200` / `slate-600`      |
| `line-strong`    | Input and outline-button borders                     | `gray-300` / `slate-600`      |
| `ink`            | Headings and primary text; fill of inverted elements | `gray-900` / `slate-100`      |
| `body`           | Running text                                         | `gray-700` / `slate-300`      |
| `muted`          | Secondary text, captions, icons                      | `gray-500` / `slate-400`      |
| `faint`          | Placeholders and disabled text                       | `gray-400` / `slate-500`      |
| `on-ink`         | Text on an `ink` fill                                | `white` / `slate-950`         |
| `accent`         | Brand tint that follows the theme (`bg-accent/10`)   | —                             |
| `accent-strong`  | Text on an accent tint                               | —                             |

Combine a suffix with any color utility: `bg-surface`, `text-muted`,
`border-line`, `divide-line`, `placeholder-faint`, `hover:bg-surface-subtle`.
Opacity modifiers work as usual (`bg-surface/80`).

Status colors (red, green, amber, blue) and categorical colors (tags, charts)
still use the Tailwind palettes with `dark:` variants. Prefer a token whenever
one fits; add a token in `index.css` when a new role recurs instead of
repeating a light/dark pair.

## Brand scale

`primary-50` to `primary-950` follow Tailwind's indigo scale, so lightness falls
monotonically and a `500 → 600 → 700` hover always darkens. Use `primary-*`
rather than `indigo-*`, `violet-*` or `purple-*` for brand accents. The
`gradient-primary` class is for the logo tile and illustrations, not buttons.

## Typography

`<html lang>` follows the UI language (see `I18nProvider`). The `--font-ui`
stack puts CJK fonts first under `:lang(zh)`, so Chinese punctuation keeps its
full-width forms, and the system Latin font first otherwise. Components inherit
the font; there is no per-element Chinese font class.

## Buttons

Use [`Button`](../../src/components/Button.tsx) for text buttons and
[`IconButton`](../../src/components/IconButton.tsx) for icon-only ones.

| Variant     | Use for                                     |
| ----------- | ------------------------------------------- |
| `primary`   | The one main action of a view               |
| `secondary` | Alternatives such as Cancel                 |
| `tonal`     | An accented secondary action (Save as copy) |
| `ghost`     | Low-emphasis actions in toolbars and rows   |
| `danger`    | Destructive actions                         |

Sizes are `sm` (36 px), `md` (44 px, the default) and `lg` (48 px). Pass only
layout classes through `className` (`flex-1`, `mt-8`, `mx-auto`); colors,
radius and padding come from the variant and size.

## Radius

Use the Tailwind scale: `rounded-xl` for buttons and inputs, `rounded-2xl` or
`rounded-3xl` for cards, `rounded-4xl` for large hero panels. Avoid arbitrary
values such as `rounded-[28px]`.
