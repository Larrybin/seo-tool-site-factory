# Codex Build Prompt: Anagram Solver

Use the SEO Tool Site Factory skill.

Short trigger:

```text
继续实现 anagram-solver
```

If the user sends that short trigger, treat it as approval to switch from completed research into `implement` mode for this site only if the Bing gate has been resolved or the user explicitly approves fallback/code-only implementation.

Build or improve the site for:

```text
site-id: anagram-solver
primary keyword: anagram solver
category: solver
locale: en
market: US
mode: implement
```

Read these files first:

```text
sites/anagram-solver/research/keyword-intent.md
sites/anagram-solver/research/competitor-research.md
sites/anagram-solver/research/product-requirements.md
sites/anagram-solver/research/seo-spec.md
sites/anagram-solver/research/ux-spec.md
sites/anagram-solver/research/design-direction.md
sites/anagram-solver/research/design-review.md
sites/anagram-solver/research/acceptance-tests.md
sites/anagram-solver/research/implementation-trace.md
sites/anagram-solver/research/status.md
sites/anagram-solver/research/launch-review.md
```

## Decision frame

- User job: turn a small set of letters into likely words fast enough to continue a puzzle or word game
- Winning angle: a cleaner filter-first solver with immediate results, local privacy, and less clutter than broad dictionary sites
- Launch constraint: keep the site draft and non-indexable until Bing evidence, design review, and post-UI validation are complete
- Evidence used: current site pack, current island behavior, Bing access attempt with saved screenshot, and fallback public competitor references clearly labeled as non-Bing ranking evidence
- Decisions made: keep the product narrow around letters plus clue filters; preserve client-only processing; use the existing word-solver recipe; block normal implementation until the source gate is resolved or explicitly bypassed
- Implementation implications: first viewport must stay tool-dominant, example entry points should be added, content must explain clue filtering and word-list limits, and analytics must remain bucket-only
- Deferred items: signed-in Bing Webmaster top 5 capture, post-UI review evidence, and launch review

## Gate status for this prompt

- Research readiness: 7
- Design specificity: 6
- Launch readiness: 2
- Research status: READY_WITH_FALLBACK
- Implementation status: BLOCKED
- Launch status: DRAFT_ONLY

## Bing gate

- Current competitor source status: `blocked-with-evidence`
- Attempted URL: `https://www.bing.com/webmasters/keyword-research?query=anagram%20solver`
- Evidence artifact: `sites/anagram-solver/research/artifacts/bing-webmaster-about-blocker.png`
- Research readiness cap for this state: 7

Do not start standard implementation while this blocker remains unless one of these is true:

1. Bing rows are captured from a signed-in session.
2. The user explicitly approves fallback implementation.
3. The user explicitly asks for code-only work.

If implementation is approved despite the Bing blocker, record the run as fallback implementation and keep launch status conservative.

## Implementation requirements when unblocked

- Keep the site as draft unless explicitly approved otherwise.
- Do not enable indexing.
- Keep site identity and content under `sites/anagram-solver/`.
- Keep interactive UI under `apps/site/src/features/anagram-solver/`.
- Keep tool logic client-side and avoid raw-input analytics.
- Reflect `design-direction.md` in `layout.config.yaml`, `theme.config.yaml`, content, and the island UI.
- Do not turn the site into a dictionary portal or add speculative export features.

## Likely implementation scope

- add example entry points
- improve empty/no-result guidance
- refine result scanning rhythm
- upgrade home, guide, and FAQ copy to be clue-filter specific
- preserve privacy note near the workbench

## Validation after implementation

```bash
pnpm site check anagram-solver
pnpm site build anagram-solver
pnpm seo audit anagram-solver
pnpm seo lint-content anagram-solver
pnpm perf audit anagram-solver
pnpm site ui-audit anagram-solver
pnpm site trace-audit anagram-solver
pnpm site launch-review anagram-solver
```
