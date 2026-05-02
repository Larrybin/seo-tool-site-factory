# Real UI Differentiation v2

Status: implemented as a structural overlay.

This project is a site factory, so every site intentionally keeps the same file contract:

```txt
site.config.yaml
tool.config.yaml
theme.config.yaml
layout.config.yaml
integrations.config.yaml
content/
messages/
```

That contract is not the visual identity. Visual and product differentiation now happens at four layers.

## 1. Recipe-level page layouts

`apps/site/src/recipes/` contains one recipe component per major product type:

| Recipe | Purpose |
| --- | --- |
| `performance-dashboard` | Typing speed test dashboard with above-fold metrics and sticky tool placement. |
| `file-drop-studio` | Upload-first image conversion studio with trust and privacy panels. |
| `elegant-generator` | Typography-oriented text generation with gallery and editorial reading areas. |
| `glitch-playground` | Dark glitch/cursed text lab with neon workbench and dark content zones. |
| `word-solver` | Search and filter oriented solver layout with sidebar examples. |
| `worksheet-learning` | Learning worksheet layout with alphabet/practice focus. |
| `course-practice` | Course-style typing practice with lesson sidebar and practice main area. |
| `editorial-practice` | Paragraph practice library with editorial sidebar. |
| `formal-assessment` | Online test layout with certificate/result framing. |
| `writing-assistant` | Editor-first writing assistant layout with suggestion/trust sidebar. |

The homepage no longer uses one universal vertical block loop for every site. `BlockRenderer.astro` delegates to `RecipeRenderer.astro`, and the recipe decides the page zones.

## 2. Component-level block variants

`apps/site/src/blocks/components/` contains block components:

```txt
HeroBlock.astro
ToolBlock.astro
ContentBlock.astro
HowItWorksBlock.astro
ExamplesBlock.astro
GuideLinksBlock.astro
FaqBlock.astro
PrivacyNoteBlock.astro
AdSlotBlock.astro
```

Each component reads `block.variant` and emits variant-aware markup, data attributes, and CSS hooks. Variants are no longer only a class on a generic block.

## 3. Tool-shell variants

`apps/site/src/tool-shells/ToolShellRenderer.astro` wraps the selected tool in a variant-specific shell:

| Variant | Use case |
| --- | --- |
| `dashboard` | Metrics-heavy typing speed tests. |
| `dropzone` | Image/file converter. |
| `elegant-workbench` | Cursive text generator. |
| `neon-workbench` | Cursed/glitch text generator. |
| `solver-panel` | Word/anagram solver. |
| `worksheet` | Cursive alphabet learning. |
| `course-panel` | Typing practice course. |
| `paragraph-panel` | Paragraph typing library. |
| `certificate` | Online test/certificate flow. |
| `editor-panel` | Writing assistant/editor. |

`ToolRenderer.astro` now renders only the selected tool. It no longer owns the shell.

## 4. Structural UI audit

`pnpm site ui-audit --all` or `pnpm ui-audit --all` now reports:

```txt
recipe
zone model
nav/footer
theme
personality
density/surface
tool shell
tool position
block sequence
block variants
```

The similarity score now uses structural tokens instead of only comparing high-level config. This helps catch sites that look too similar even when their colors differ.

## Why the repository still looks consistent

The repository structure stays consistent by design. A factory needs predictable site packs so CLI commands, SEO audits, domain automation, and deployment scripts work across every site.

What should differ is:

```txt
page recipe
block variants
tool shell
content structure
theme personality
interaction model
```

The v2 differentiation system focuses on those layers rather than making every directory structure unique.
