# UX Specification: Anagram Solver

## 1. UX Goal

Make the user feel that this solver is faster to start, easier to narrow, and less distracting than broad word-tool portals.

## 2. Above-the-Fold Layout

Required elements:

- H1
- short value proposition
- primary letter input
- result area
- instant result count
- clue filters
- example starter chips
- privacy reassurance near the tool

Tool-first rules:

- The first screen must read as a working solver, not a landing page.
- The tool container must hold more visual weight than the headline and decorative content.
- A user should know where to start within 3 seconds without reading body copy.
- Decorative or branding elements must not appear more actionable than the actual solver.

## 3. Primary Task Path

The ideal task path should be:

1. Land on page.
2. Enter letters.
3. Narrow by minimum length or clue pattern if needed.
4. Use the result list.

Target: complete the core task in under 3 interactions.

## 4. States

### Empty state

Show a calm starter message with example inputs and explain that only letters are used.

### Input state

Update results immediately as the user types or changes filters.

### Result state

Show a clear total count and stable result chips or grouped rows that are easy to scan.

### Error state

If the word index fails to load, show a short retry-oriented message.

### Long input / loading state

Keep the page stable and suggest using clue filters if the result list is broad.

## 5. Mobile UX

- No horizontal scrolling.
- Input, filters, and result count stay visible without large gaps.
- Buttons and chips use comfortable touch targets.
- Starter examples are easy to tap.
- Explanatory content comes after the tool.
- The first obvious interaction target appears before non-essential decorative content.

## 6. Accessibility

- Visible labels for fields.
- Keyboard-operable controls.
- Visible focus states.
- Clear result change feedback.
- No keyboard traps.

## 7. Ad Placement Rules

- No ads near primary actions.
- No ads inside the result panel.
- No ads that shift the tool after interaction.
- No popup before task completion.

## 8. UI Differentiation

Existing similar sites in this factory:

- typing-test-online
- cursed-text-generator

Differentiation choices for this site:

- Recipe: word-solver
- Nav variant: compact
- Hero variant: search
- Tool variant: solver-panel
- Visual personality: compact puzzle workbench
- Block order: hero, tool, examples, content, faq
- Density/surface: compact but readable, with the tool stronger than surrounding copy

## 9. Microcopy

### Placeholder text

`e.g. listen`

### Example chips

- `listen`
- `triangle`
- `react`

### Copy success message

Not needed for v1 because copy is not a primary action.

### Clear/reset confirmation if needed

Reset can be silent if it is obvious and reversible.

## 10. Quality Checklist

- Tool visible early.
- Tool is the dominant first-viewport object.
- Main task is obvious.
- Examples are useful.
- Mobile layout is usable.
- Privacy note is close to the tool.
- Page does not feel like a thin template.
- Removing decorative elements would not make the page substantially easier to use.
