# UI Differentiation System

The UI system has two layers.

## Level 1: Configured visual recipes

Every site has:

```txt
theme.config.yaml
layout.config.yaml
```

`theme.config.yaml` controls the visual system: theme name, personality, density, surface style, colors, radius, and ad layout behavior.

`layout.config.yaml` controls the homepage recipe and block sequence.

## Level 2: Real structural differentiation

The current implementation adds:

```txt
apps/site/src/recipes/
apps/site/src/blocks/components/
apps/site/src/tool-shells/
apps/site/src/styles/real-ui-differentiation-v2.css
```

This means sites can now differ by real component structure, not just colors or CSS classes.

## Current recipe assignments

| Site | Recipe |
| --- | --- |
| `typing-speed-test` | `performance-dashboard` |
| `convertir-imagen-a-png` | `file-drop-studio` |
| `cursive-generator` | `elegant-generator` |
| `cursed-text-generator` | `glitch-playground` |
| `anagram-solver` | `word-solver` |
| `cursive-alphabet` | `worksheet-learning` |
| `typing-practice` | `course-practice` |
| `typing-practice-paragraph` | `editorial-practice` |
| `typing-test-online` | `formal-assessment` |
| `correcteur-orthographe` | `writing-assistant` |

## Rules

1. Do not create one-off page files for a site unless at least two sites need the pattern.
2. Add a block variant before adding ad-hoc markup to MDX.
3. Add a recipe when a site needs a different page architecture, not merely a different color.
4. Tool UI and tool shell are separate: tool logic lives in the tool island; shell presentation lives in `tool-shells/`.
5. Run `pnpm ui-audit --all` before launching a new site or moving a site to a real domain.
