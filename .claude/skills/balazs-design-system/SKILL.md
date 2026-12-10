---
name: balazs-design-system
description: The Balázs design system for this site (my-site/). Use before building or restyling any page, section or component, or when choosing colours, type, spacing, radii, icons or button styles.
---

# Balázs design system

The design system behind Balázs's personal site. Source of truth for values is the code in `my-site/src/index.css`; the published reference (tokens, component previews, icons) is https://claude.ai/artifact/UStax5LStb2G58K1rvdS4r. Usage rules for tokens and buttons are also in `AGENTS.md` at the repo root. Read both before changing styles.

## Look

Quiet and typographic: one centred 600px column, one font size, a near-black page, hierarchy carried by weight and grey rather than size or colour. It should feel like a well-kept notebook, not a product page. No brand hue: greys only; colour comes only from photos and video thumbnails.

## Content

- Voice: first person, plain, warm. No marketing superlatives.
- Labels are a single noun or proper name: "Essays", "LinkedIn", "Book a time".
- Section headings: a medium-weight title, then a muted description after a middle dot, e.g. **Build in public** · Videos where I'm working on building our startups.
- Dates and places are muted: "Oct 14", "October · Budapest, HU". Use "Soon" for things not out yet.
- Inline links in body copy use `.site-link` (underline, 3px offset). Other links are not underlined and fade to 75% opacity on hover.

## Colour

Use the CSS variables only, never raw values. Dark is the default; light is opt-in via `ThemeToggle` (`data-theme` on `<html>`).

| Token | Dark | Light | Use |
|---|---|---|---|
| `--page` | #0e0e0e | #fafafa | Page background |
| `--bg-surface` | #111 | #fff | The one raised surface: travel card, dock |
| `--bg-icon` | #171717 | #f0f0f0 | Quiet button / icon fill |
| `--bg-icon-hover` | #1f1f1f | #ebebeb | Its hover |
| `--text` | #fff | #0a0a0a | Titles and body |
| `--text-muted` | #6e6e6e | #737373 | Dates, places, descriptions, icons (fails 4.5:1 in dark: avoid for long passages) |
| `--border-divider` | #181818 | = `--bg-icon-hover` | Section rules, secondary button border |
| `--border-faint` | #141414 | #ebebeb | Dock outline only |
| `--button-bg` / `-hover` / `--button-text` | #fff / #f0f0f0 / #0a0a0a | #0a0a0a / #262626 / #fff | The single solid call to action; keep the three together |
| `--image-placeholder` | #171717 | #171717 | Empty image fill only |

No shadows: use hairline borders instead.

## Type

- One family: `--font-sf` (system SF stack, no font files).
- Essentially one size: body 14/22 (`--font-14` / `--font-22`), already set on `:root`. Use it for text, buttons, labels, meta, back links.
- Hierarchy by weight (`font-medium`, 500) and `--text` vs `--text-muted`, not size.
- Essays only: H1 `--font-20`/`--font-28`, H2 `--font-18`/`--font-24`, H3 stays on the body pair.
- Keep each size with its line height; never use a line-height token as a font size.

## Space and layout

- Column: `.page-container` (`--page-max-width` 600px, `--page-padding-inline` 1.5rem).
- Page top `--page-padding-120`; essay bottom `--page-padding-200`; essay H2 / image spacing `--page-padding-24`; essay list items `--page-padding-12`.
- Literal gaps: 8px between buttons and title · description, 16px default stack gap and grid gutter, 32px below the avatar / above the button row / between years, 56px between home sections.

## Shape and motion

- `rounded-full` for anything you press (buttons, dock, icons); 16px (`rounded-2xl`) for anything you look at (cards, images, avatar); 4px only on tiny squares.
- Colour transitions 150ms. The globe spins slowly and stops under `prefers-reduced-motion`. Nothing else moves.

## Icons

16px glyphs in `--text-muted`: 1.25-stroke outlines (arrow, blog, video) or filled marks (social). Social marks in buttons sit at 50% opacity in theme greys, never brand colours. An up-right arrow follows any title that opens a new tab. Dock icons (`TelegramIcon`, `GitHubIcon`, `XIcon`) and theme icons (`SunIcon` in dark, `MoonIcon` in light) are reserved for their controls — see `AGENTS.md`.

## Components

Reuse these from `my-site/src/components/` instead of building new ones:

- Building blocks: `Button`, `LinkSection`, `PageContainer`, `PlaceholderImage`
- Site furniture: `FloatingDock`, `ThemeToggle`
- Content: `TravelPlan`, `SiteGlobe` (cobe), `ImageGallery`
- Home sections: `IntroSection`, `WritingSection`, `AmbientSection`

Button styles (details in `AGENTS.md`): text-only for the back link above a page; `site-link` for links in a sentence; icon-only (with an accessible label) for the dock's social links and the theme switch; solid `--button-bg` only for the dock's "Work with me". The home page footer (`--text-muted`, current location and what's next) appears only on the home page.

There is no logo: write "Balázs" in medium weight wherever a mark would go.
