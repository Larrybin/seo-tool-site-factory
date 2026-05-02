# UX Specification: Typing Test Online

## 1. UX Goal

Make the user feel that this typing test is faster, clearer, and more trustworthy than the pages currently ranking for `typing test online`.

## 2. Above-the-Fold Layout

Required elements:

- H1
- Short value proposition
- Primary typing area
- Result/output area
- Primary action or instant preview
- Reset / finish controls
- Example starter chips
- Privacy reassurance if users enter sensitive text

Tool-first rules:

- The first screen must read as a working tool, not a landing page.
- The tool container must hold more visual weight than the headline and decorative content.
- A user should know where to start within 3 seconds without reading body copy.
- Decorative or branding elements must not appear more actionable than the actual tool.

## 3. Primary Task Path

The ideal task path should be:

1. Land on page.
2. Start typing.
3. See timer and live metrics.
4. Finish or reset.
5. Read the result.

Target: complete the core task in under 3 interactions.

## 4. States

### Empty state

Show the prompt, duration controls, and a ready message.

### Input state

Show live timer, prompt progress, and current typing metrics.

### Result state

Lock the final score summary and keep reset visible.

### Error state

Use a plain readable message if timer or input state breaks.

### Long input / loading state

Keep the layout stable and avoid horizontal overflow.

## 5. Mobile UX

- No horizontal scrolling.
- Input and output remain easy to compare.
- Buttons use comfortable touch targets.
- Finish / reset actions are not hidden.
- Explanatory content comes after the tool.
- The first obvious interaction target appears before non-essential decorative content.

## 6. Accessibility

- Visible labels for fields.
- Accessible names for icon buttons.
- Keyboard-operable controls.
- Visible focus states.
- Clear result change feedback.
- No keyboard traps.

## 7. Ad Placement Rules

- No ads near primary actions.
- No ads inside the result panel.
- No ads that shift the test after interaction.
- No popup before task completion.

## 8. UI Differentiation

Existing similar sites in this factory:

- typing-speed-test
- typing-practice
- typing-practice-paragraph

Differentiation choices for this site:

- Recipe: formal-assessment workbench
- Nav variant: minimal formal nav
- Hero variant: short utility intro, not a promotional hero
- Tool variant: certificate-style result panel with a timed prompt area above it
- Visual personality: quiet assessment console, not a loud gaming layout
- Block order: tool first, then examples, then explanation, then FAQ
- Density/surface: compact, calm, readable, and measurement-focused

## 9. Microcopy

### Placeholder text

Start typing here.

### Example chips

- 15 second check
- 60 second test
- accuracy warmup
- exam practice
- speed check

### Copy success message

Copied result summary.

### Clear/reset confirmation if needed

Reset test and start over?

## 10. Quality Checklist

- Tool visible early.
- Tool is the dominant first-viewport object.
- Main task is obvious.
- Examples are useful.
- Copy action is reliable.
- Mobile layout is usable.
- Privacy note is close to the tool.
- Page does not feel like a thin template.
- Removing decorative elements would not make the page substantially easier to use.
