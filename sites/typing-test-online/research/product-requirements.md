# Product Requirements: Typing Test Online

## 1. Goal

Build a production-ready, SEO-friendly, fast, mobile-first typing test website for `typing test online`.

The page must help users complete the typing test immediately, without login, without intrusive popups, and with the tool visible above the fold.

## 2. Target Keywords

### Primary keyword

- typing test online

### Secondary keywords

- online typing test
- typing test
- free typing test
- typing speed test online

### Related long-tail keywords

- typing test online free
- 60 second typing test
- typing test online no login
- typing test with WPM and accuracy

## 3. User Job

> Take a web-based typing test and get a result quickly.

## 4. Core User Flow

1. User lands on the page.
2. User sees the test immediately.
3. User selects a duration if needed.
4. User types the prompt.
5. User sees timer and result metrics.
6. User resets or repeats the test.

## 5. Required Features

### Core

- timed typing test
- WPM, CPM, accuracy, and errors result display
- duration presets
- prompt preview
- clear/reset action
- visible privacy note

### Nice-to-have

- finish now action
- example prompt chips
- simple result sharing or copyable summary if useful

### Do not build

- login or account flow
- certificate generation in the first launch
- course catalog
- leaderboard competition mode

## 6. Tool Behavior

### Input

- Accept: keyboard text input in the test field
- Reject: empty submission as a completed test; the user should type first
- Max length: long enough to cover the longest prompt plus accidental extra input, but not unbounded UI growth
- Preserve whitespace: yes
- Support Unicode: yes
- Support emoji: yes, but treat them as typed characters for comparison
- Empty state: show prompt, duration, and a ready status

### Output

- Update mode: on button click for reset / finish; live while typing for timer and metrics
- Copy behavior: copy result summary or metrics if provided
- Download behavior: none for the initial launch
- Error behavior: show a clear message if the timer or input state becomes invalid
- Local history: none by default

## 7. Edge Cases

| Case | Expected behavior |
|---|---|
| Empty input | Show ready state and do not mark a completed result. |
| Very long input | Keep layout stable and finish cleanly without overflow. |
| Emoji or Unicode input | Accept and score consistently. |
| Multiple lines | Preserve line breaks and continue scoring. |
| Special symbols | Accept them and compare literally. |
| Mobile paste/upload | Paste should work on mobile; no upload needed. |
| Invalid input | Surface a simple, readable error or ignore invalid completion attempts. |

## 8. UI Requirements

### Above the fold

- H1
- One-sentence value proposition
- Primary input / typing area
- Output/result area
- Main action buttons
- Example chips or starter actions
- Character/word/count/metadata if useful

### Below the fold

- How it works
- Use cases
- Examples
- Related tools
- FAQ
- Privacy note

## 9. Accessibility Requirements

- Every input must have a visible label.
- All buttons must be keyboard accessible.
- Focus states must be visible.
- Copy success must be announced visually and accessibly.
- No keyboard trap.
- Touch targets must be comfortable on mobile.
- Color contrast should use accessible defaults.

## 10. Privacy Requirements

- Core operation should run locally in the browser if possible.
- Do not store raw user input on the server.
- Local history must be optional and clearable.
- Add a visible privacy note near the tool.
- Do not include raw user input in analytics.

## 11. Performance Requirements

- Static/SSR-render SEO-critical content.
- Hydrate only the interactive tool.
- Avoid heavy dependencies.
- Avoid layout shift.
- Keep reachable client JS small.
- Keep the tool responsive during typing or solving.

## 12. Acceptance Criteria

- User can complete the main task in under 3 interactions.
- Tool is usable on mobile without horizontal scrolling.
- Copy or finish action works and shows success state if relevant.
- Page has title, meta description, canonical, Open Graph tags.
- Page has valid structured data only where appropriate.
- Page has sitemap.xml and robots.txt via factory generation.
- Edge cases listed above pass.
