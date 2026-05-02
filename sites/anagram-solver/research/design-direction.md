# Design Direction: Anagram Solver

## 1. Design Source

- Site ID: anagram-solver
- Primary keyword: anagram solver
- Category: solver
- Locale: en
- Market: US
- Design source: existing site direction refined from current scaffold
- Design status: draft
- Design-new decision: yes
- Design-new reason: the current site exists, but its design has not been approved through the research gate and still reads like a lightweight scaffold
- Consultation used: deferred
- Shotgun used: deferred
- Reused cluster system: word-solver family
- Reuse justification: the existing recipe fits the job, but the visual hierarchy and micro-interaction details need keyword-specific tightening
- Related cluster: word-solver
- Reference research files:
  - `sites/anagram-solver/research/competitor-research.md`
  - `sites/anagram-solver/research/product-requirements.md`
  - `sites/anagram-solver/research/seo-spec.md`
  - `sites/anagram-solver/research/ux-spec.md`

## 2. Product Context

### Target user

Someone solving a word puzzle who already has letters and wants likely answers quickly.

### User job

Turn a scrambled set of letters into usable words quickly.

### Design problem

The interface must make the solver feel immediate and clue-friendly, not like a generic utility or a dictionary portal.

## 3. Visual Personality

- Aesthetic direction: compact puzzle workbench
- Decoration level: low
- Tone: quick, clear, quietly confident
- What users should notice first: the letter input and active result area
- What users should click first: the main letter input or an example chip
- What must remain visible in the first viewport: input, filters, visible result count, and the beginning of the results
- What should feel different from competitors: fewer distractions, more obvious clue filters, and a tidier result-reading rhythm
- Decorative ideas intentionally rejected because they would compete with the tool: puzzle illustrations, oversized letter art, floating notes, and side panels with trivia

## 4. Typography

- Display / hero: modest, sturdy headline with no oversized poster treatment
- Body: readable sans-serif
- UI labels: slightly tighter, higher-contrast sans-serif labels
- Data / counters: stable, compact numerals for result count
- Loading strategy: no dramatic animated text

## 5. Color

- Approach: restrained
- Primary: deep forest green carried forward from the current theme
- Secondary: warm parchment or pale neutral support tones
- Neutral surfaces: off-white, moss-tinted gray, and white
- Semantic colors: green for ready/success, amber for caution, red for load failure only
- Dark mode strategy: not required for this pass

## 6. Density, Spacing, And Surfaces

- Density: compact
- Spacing base: 8px rhythm
- Border radius scale: medium, practical, not playful
- Surface strategy: one dominant solver surface and quieter content sections below
- Card usage rules: use a framed tool surface and simple FAQ/content cards only where needed

## 7. Layout Recipe

- Recipe: word-solver
- Nav variant: compact
- Hero variant: search
- Tool variant: solver-panel
- Block order: hero, tool, examples, content, faq
- Above-the-fold composition: short intro over or beside the dominant tool panel
- Related content placement: below the tool only

## 8. Tool-First Viewport Contract

- Is this page task-first utility UI? yes
- Largest visual entity in first viewport: the solver panel
- Why that entity is the tool instead of the headline: users came to test letters against possible words, not to read brand framing
- Primary input visible immediately on desktop: yes
- Primary action visible immediately on desktop: yes
- Primary input visible in the early 390px viewport: yes
- Primary action visible in the early 390px viewport: yes
- Decorative elements allowed in first viewport: subtle texture or color separation behind the panel
- Decorative elements intentionally excluded from first viewport: puzzle graphics, side notes, badge clouds, and oversized hero copy
- Failure condition that would mean this design reads like a landing page instead of a tool: the headline or decorative copy block dominates the page more than the input and results

## 9. Tool Workbench Pattern

- Input placement: top of the workbench
- Output placement: directly under the filters
- Mode controls: minimum length first, then clue filters
- Primary actions: type letters and adjust filters
- Secondary actions: starter examples and reset
- Example entry points: chips for common anagram sets
- Privacy note placement: inside the same workbench, beneath the results or actions

## 10. Mobile Design

- 375-390px layout: single-column workbench with the input first and filters/results immediately after
- Touch target rules: comfortable chip and input spacing
- Input/output comparison: results begin without a large scroll gap
- Sticky controls: not needed
- Long result behavior: wrap cleanly and invite the user to narrow with filters
- What users encounter before the first interaction target: title, short subtitle, then the input

## 11. Motion

- Motion level: minimal
- Page-load behavior: no dramatic entrance animation
- Tool interaction behavior: instant result changes only
- Copy/success feedback: not a focus for v1
- Reduced motion behavior: no critical action depends on motion

## 12. Accessibility

- Focus treatment: high-contrast outline on all inputs and chips
- Label strategy: explicit labels for every field
- Screen reader announcements: clear status text for counts and load failure
- Contrast requirements: dark text on pale surfaces
- Keyboard path: input, min length, clue filters, examples, then supporting content

## 13. Anti-Template Constraints

This site must avoid:

- Generic centered hero plus three feature cards.
- Decorative icon circles.
- Purple/blue gradient defaults.
- Same block rhythm as other factory sites.
- Copy that describes design instead of the user's task.
- Oversized hero typography that visually outranks the tool.
- Floating decorative side cards or note cards that compete with the input area.
- Equal visual weight between branding copy and task UI.
- Mobile first screens that show atmosphere before obvious interaction.

## 14. Differentiation From Existing Factory Sites

| Existing site | Similarity risk | Required difference |
|---|---|---|
| typing-test-online | medium | this page should feel more compact and clue-filter focused, not assessment-oriented |
| cursed-text-generator | low | avoid theatrical styling and keep this page calmer and more utilitarian |

## 15. Design Skill Decisions

### Design consultation

- Used / deferred: deferred
- Reason: this run is still blocked at the research gate, so a heavier visual exploration would be premature
- Key constraints: tool-first viewport, no portal clutter, no decorative competition

### Design shotgun

- Used / deferred: deferred
- Reason: one clear compact-workbench direction is enough until Bing evidence or explicit fallback approval
- Variants considered: none in this run
- Chosen variant: compact puzzle workbench

### Approved direction

- Approved direction: compact puzzle workbench
- Why this direction is better for the keyword: it supports the urgent solve-and-narrow job without turning the page into a content hub
- What must not change during frontend implementation: the solver panel must remain the dominant object
- What must not outrank the tool during frontend implementation: headline scale, decorative panels, or badge-heavy hero copy
