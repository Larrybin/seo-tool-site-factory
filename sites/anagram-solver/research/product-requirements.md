# Product Requirements: Anagram Solver

## 1. Goal

Build a draft-ready, SEO-friendly, fast, mobile-first site for `anagram solver` that helps users find words from letters immediately and narrow the list with clue-based filters.

## 2. Target Keywords

### Primary keyword

- anagram solver

### Secondary keywords

- word unscrambler
- anagram finder
- words from letters

### Related long-tail keywords

- anagram solver with letters
- anagram solver with first letter known
- find words from scrambled letters

## 3. User Job

> Turn a scrambled set of letters into usable words quickly.

## 4. Core User Flow

1. User lands on the page.
2. User sees the solver immediately.
3. User enters letters.
4. User optionally narrows by minimum length or clue pattern.
5. User scans candidate words and uses the result in a puzzle or word game.
6. User reads examples or FAQ only if needed.

## 5. Required Features

### Core

- letter input with immediate result updates
- minimum length control
- starts-with, contains, and ends-with filters
- visible result count
- privacy note near the tool

### Nice-to-have

- example chips that preload common inputs
- grouped results by word length
- explicit reset action

### Do not build

- login, saved history, or accounts
- export/download features
- official Scrabble scoring or board rules

## 6. Tool Behavior

### Input

- Accept: A-Z letters typed or pasted by the user
- Reject: punctuation, digits, and symbols as meaningful letters; sanitize them out
- Max length: support normal puzzle inputs first; show guidance if unusually long input is entered
- Preserve whitespace: no
- Support Unicode: sanitize to ASCII letters in v1
- Support emoji: no; strip them and explain if needed
- Empty state: show example guidance and no-result help without implying an error

### Output

- Update mode: instant
- Copy behavior: not required for v1 because the core job is scanning candidate words
- Download behavior: none
- Error behavior: if the word index cannot load, show a clear retry message
- Local history: none

## 7. Edge Cases

| Case | Expected behavior |
|---|---|
| Empty input | Show starter guidance and zero results without a harsh error tone. |
| Very long input | Keep the page responsive and encourage the user to narrow with filters. |
| Emoji or Unicode input | Strip unsupported characters and solve only from valid letters. |
| Multiple lines | Flatten into letters only. |
| Special symbols | Ignore them safely. |
| Mobile paste/upload | Paste should work into the single input field; no upload feature is needed. |
| Invalid input | Explain that only letters are used and ignore the rest. |

## 8. UI Requirements

### Above the fold

- H1
- one-sentence value proposition
- primary input
- result area
- filter controls
- example starter chips
- visible result count

### Below the fold

- how it works
- examples
- use cases
- related tools
- FAQ

## 9. Accessibility Requirements

- Every input must have a visible label.
- All controls must be keyboard accessible.
- Focus states must be visible.
- Result changes should be easy to understand.
- No keyboard trap.
- Touch targets must stay comfortable on mobile.
- Color contrast should use accessible defaults.

## 10. Privacy Requirements

- Core operation runs locally in the browser.
- Do not store raw user input on the server.
- No local history in v1.
- Keep a visible privacy note near the tool.
- Do not include raw user input in analytics.

## 11. Performance Requirements

- Static/SSR-render SEO-critical content.
- Hydrate only the interactive solver island.
- Avoid heavy dependencies.
- Avoid layout shift when results change.
- Keep the tool responsive during typing.

## 12. Acceptance Criteria

- User can complete the main task in under 3 interactions.
- Tool is usable on mobile without horizontal scrolling.
- Filters make result narrowing obvious.
- Page has title, meta description, canonical, and Open Graph tags through the factory.
- Structured data matches visible content only.
- Draft site keeps indexing disabled.
