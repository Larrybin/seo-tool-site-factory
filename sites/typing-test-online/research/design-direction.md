# Design Direction: Typing Test Online

## 1. Design Source

- Site ID: typing-test-online
- Primary keyword: typing test online
- Category: tester
- Locale: en
- Market: US
- Design source: new site direction / reused cluster system / existing DESIGN.md
- Design status: draft
- Design-new decision: yes
- Design-new reason: the typing test cluster exists in the factory, but this keyword needs its own first-viewport treatment and result emphasis.
- Consultation used: deferred
- Shotgun used: deferred
- Reused cluster system: typing-speed-test family
- Reuse justification: the interaction model is shared, but the page needs a specific assessment-workbench feel rather than a practice-dashboard feel.
- Related cluster: typing-speed-test / typing-practice / typing-practice-paragraph
- Reference research files:
  - `sites/typing-test-online/research/competitor-research.md`
  - `sites/typing-test-online/research/product-requirements.md`
  - `sites/typing-test-online/research/seo-spec.md`
  - `sites/typing-test-online/research/ux-spec.md`

## 2. Product Context

### Target user

Someone who wants a quick browser typing test and a trustworthy score without extra setup.

### User job

Take a web-based typing test and get a result quickly.

### Design problem

The interface must help users start typing immediately while making the site feel specific to `typing test online`, not like another recycled practice page.

## 3. Visual Personality

- Aesthetic direction: quiet assessment console
- Decoration level: low
- Tone: precise, calm, measured
- What users should notice first: the typing area and test controls
- What users should click first: duration or the typing field, depending on the chosen layout
- What must remain visible in the first viewport: test prompt, typing field, timer/result summary, and reset/finish controls
- What should feel different from competitors: less course-like, less ad-like, less competitive, and more like a clean measurement instrument
- Decorative ideas intentionally rejected because they would compete with the tool: trophy art, leaderboard callouts, oversized hero text, floating notes, and poster-style side panels

## 4. Typography

- Display / hero: restrained sans-serif headline with modest size, no dramatic scaling
- Body: highly readable sans-serif
- UI labels: compact sans-serif with clear weight contrast
- Data / counters: tabular or visually stable numerals if available
- Loading strategy: no animated typography; keep numeric changes stable

Avoid default-looking font choices unless the existing cluster system requires them.

## 5. Color

- Approach: balanced and restrained
- Primary: deep navy or near-black for text and emphasis
- Secondary: muted cool accent for state and progress
- Neutral surfaces: pale gray or off-white with a subtle border
- Semantic colors: a calm green for success, amber for warning, red only for errors
- Dark mode strategy: if supported, invert the same balanced surfaces without neon accents

Avoid one-note palettes and default purple/blue gradient systems unless there is a keyword-specific reason.

## 6. Density, Spacing, And Surfaces

- Density: comfortable compact
- Spacing base: 8px rhythm with slightly larger gaps between tool sections
- Border radius scale: subtle, functional, not playful
- Surface strategy: one primary tool surface with a few supporting content bands below
- Card usage rules: only for the tool surface and repeated examples or FAQ items; no floating feature-card collage

## 7. Layout Recipe

- Recipe: formal-assessment
- Nav variant: minimal
- Hero variant: small utility intro with the tool immediately following
- Tool variant: assessment console with prompt, timer, metrics, and reset/finish controls
- Block order: intro, tool, examples, how it works, use cases, FAQ
- Above-the-fold composition: tool dominates; intro copy stays short
- Related content placement: below the tool, not beside it

## 8. Tool-First Viewport Contract

- Is this page task-first utility UI? yes
- Largest visual entity in first viewport: the test workbench
- Why that entity is the tool instead of the headline: the page exists to measure typing, and the controls/results are what users came for
- Primary input visible immediately on desktop: yes
- Primary action visible immediately on desktop: yes
- Primary input visible in the early 390px viewport: yes
- Primary action visible in the early 390px viewport: yes
- Decorative elements allowed in first viewport: subtle progress bar, compact state label
- Decorative elements intentionally excluded from first viewport: banners, illustrations, floating notes, trophy graphics, leaderboard strips
- Failure condition that would mean this design reads like a landing page instead of a tool: the headline or a decorative panel becomes more visually dominant than the typing area and timer

## 9. Tool Workbench Pattern

- Input placement: centered in the main tool surface, directly under the prompt
- Output placement: metric strip and final result summary immediately below the input
- Mode controls: duration pills or segmented buttons across the top of the tool
- Primary actions: finish now and reset
- Secondary actions: example chips and copy result if used
- Example entry points: quick duration presets and sample prompt chips
- Privacy note placement: directly below the action row, inside the same tool surface

## 10. Mobile Design

- 375-390px layout: single-column stack with the tool taking the full width first
- Touch target rules: 44px minimum height, no cramped pills
- Input/output comparison: prompt, input, and metrics stay close together vertically
- Sticky controls: none required for the initial build
- Long result behavior: wrap text and keep the metric band stable
- What users encounter before the first interaction target: title, one short sentence, then the actual test controls

## 11. Motion

- Motion level: minimal
- Page-load behavior: no dramatic entrance motion
- Tool interaction behavior: only subtle progress and result-state changes
- Copy/success feedback: brief color/state change and accessible message
- Reduced motion behavior: no interaction depends on animation

## 12. Accessibility

- Focus treatment: visible high-contrast ring on all controls
- Label strategy: explicit labels for the typing field and duration controls
- Screen reader announcements: live region for timer/result changes
- Contrast requirements: text and controls must pass accessible contrast on pale surfaces
- Keyboard path: tab to duration, prompt input, finish/reset, then optional content below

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
| typing-speed-test | high | keep this site calmer, simpler, and more assessment-like |
| typing-practice | medium | avoid practice-course language and make the result state more prominent |
| typing-practice-paragraph | medium | avoid paragraph-practice framing and keep the prompt/test flow more direct |

## 15. Design Skill Decisions

### Design consultation

- Used / deferred: deferred
- Reason: the existing typing cluster already provides a reusable structure; this pass is documenting the specific direction for the `typing test online` page.
- Key constraints: tool-first first viewport, no decorative competition, no login, no ad pressure near the action.

### Design shotgun

- Used / deferred: deferred
- Reason: one clear assessment-console direction is enough for this keyword.
- Variants considered: none
- Chosen variant: quiet assessment console

### Approved direction

- Approved direction: quiet assessment console with a small intro and a dominant test surface
- Why this direction is better for the keyword: it matches the user’s urgent measurement intent and avoids the clutter common in ranking pages
- What must not change during frontend implementation: the tool must stay visually dominant, easy to start, and easy to read
- What must not outrank the tool during frontend implementation: hero text, decorative frames, or any promotional copy
