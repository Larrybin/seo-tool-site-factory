# Competitor Research: anagram solver

## 1. Research Metadata

- Site ID: anagram-solver
- Primary keyword: anagram solver
- Category: solver
- Locale: en
- Search market: US
- Research date: 2026-05-02
- User job: turn a scrambled set of letters into usable words quickly
- Expected action: enter letters, narrow by length or clue pattern, and use the result list

## 2. Bing Webmaster Source

Primary competitor selection must come from Bing Webmaster Tools Keyword Research.

- Companion workflow: `/Users/bin/.codex/skills/seo-demand-validation/SKILL.md`
- Browser/network workflow: `/Users/bin/.codex/skills/web-access/SKILL.md`
- Bing site URL: unavailable in this run because a signed-in keyword research session was not reachable
- Bing date range: 3M
- Bing keyword searched: anagram solver
- Data quality notes: public SERP references below are fallback context only and are not a substitute for Bing ranked rows

### Bing Webmaster Capture Attempt

Use exactly one status: `captured`, `blocked-with-evidence`, `not-attempted`, or `user-approved-skip`.

- Status: `blocked-with-evidence`
- Attempted at: 2026-05-02 16:30 CST
- Attempted by: Playwright browser session
- Bing siteUrl: not available
- Exact keyword: anagram solver
- Date range: 3M
- Attempted URL: https://www.bing.com/webmasters/keyword-research?query=anagram%20solver
- Browser/session: Playwright MCP browser
- Result: navigation redirected to the public Bing Webmaster landing/about flow instead of the signed-in keyword research table
- Blocker text: Bing Webmaster keyword ranking rows were not accessible from the current session because the run reached the public landing page and sign-in was still required for account-level keyword research data
- Screenshot or artifact path: `sites/anagram-solver/research/artifacts/bing-webmaster-about-blocker.png`
- User approval context if skipped: not applicable

### Bing Status Interpretation

Implementation is blocked by the source gate unless the user explicitly approves fallback implementation or asks for code-only work.

### Raw Captured Top 10 Rows

No rows were captured in this run because the Bing ranking table was not reachable.

| Bing rank | Title | URL | Topics | Captured? |
|---:|---|---|---|---|
| 1 | unavailable | unavailable | unavailable | no |
| 2 | unavailable | unavailable | unavailable | no |
| 3 | unavailable | unavailable | unavailable | no |
| 4 | unavailable | unavailable | unavailable | no |
| 5 | unavailable | unavailable | unavailable | no |
| 6 | unavailable | unavailable | unavailable | no |
| 7 | unavailable | unavailable | unavailable | no |
| 8 | unavailable | unavailable | unavailable | no |
| 9 | unavailable | unavailable | unavailable | no |
| 10 | unavailable | unavailable | unavailable | no |

### Required competitor selection rule

The first five Bing Webmaster rows are still required before a normal implementation pass. Public references below are only low-confidence fallback research used to identify likely ranking patterns.

### Evidence Used

- Bing Webmaster rows captured: none
- Artifact or screenshot path: `sites/anagram-solver/research/artifacts/bing-webmaster-about-blocker.png`
- Fallback sources, if any: public pages from Word.tips, WordFind, and UnscrambleX used only to inspect common product and UX patterns
- Confidence level: medium for product-pattern observations, low for ranking order
- Evidence gaps: no verified Bing top 5 ranking table yet; no signed-in Bing keyword report rows

### Decisions Made From Evidence

- Required competitor set: pending actual Bing capture
- Fallback competitor set, if approved: Word.tips anagram solver, WordFind anagram solver, UnscrambleX anagram solver, plus adjacent "words from letters" utilities
- Primary opportunity: beat broad dictionary-style pages with a smaller, faster workbench focused on clue-based filtering
- Implementation implications: keep the solver first, keep explanation copy short, surface filters clearly, and explain word-list boundaries
- Deferred items: capture Bing rows from a signed-in session before standard implementation

## 3. Bing Webmaster Top 5 Ranking Competitors

Pending actual Bing capture.

| Bing rank | Title | URL | Topics | Included in deep review? | Exclusion reason if no |
|---:|---|---|---|---|---|
| 1 | pending Bing capture |  |  | no | blocked by source access |
| 2 | pending Bing capture |  |  | no | blocked by source access |
| 3 | pending Bing capture |  |  | no | blocked by source access |
| 4 | pending Bing capture |  |  | no | blocked by source access |
| 5 | pending Bing capture |  |  | no | blocked by source access |

## 4. Search Intent Summary

### Primary intent

Immediate tool use: users want to type letters and see valid words with as little friction as possible.

### Secondary intents

- use known clue fragments such as first or last letter
- compare shorter and longer outputs for crosswords, racks, or puzzle practice
- understand whether the tool is suitable for casual word games versus official tournament play

### Non-intents

- a complete reference dictionary
- board-based Scrabble scoring
- editorial content without a working solver

### Bing ranking notes

- Bing Webmaster ranking pattern: pending actual capture
- Dominant page types: likely large word-tool portals and dictionary-adjacent utility pages
- Ranking small sites: unknown until Bing rows are captured
- Needs Bing Webmaster recapture: yes

## 5. Competitor Snapshot

Fallback observations only; not verified Bing rank order.

| Bing rank | URL | Page type | Tool above fold | Core features | UX weakness | SEO weakness | Opportunity |
|---:|---|---|---|---|---|---|---|
| fallback | https://word.tips/anagram-solver/ | word-tool portal | yes | letters input, rich filters, long supporting content | dense interface and portal-style surrounding chrome | breadth can dilute the exact "quick solve" job | win with calmer first screen and fewer competing controls |
| fallback | https://wordfind.com/anagram-solver/ | word-game utility portal | yes | search, multiple helper links, game-oriented framing | heavy navigation and many adjacent links | page intent can blur into general word-help hub | keep one tight workflow and fewer distractions |
| fallback | https://unscramblex.com/anagram-solver | unscrambler utility page | yes | letter input, results, supporting content | tends toward generic utility styling | weaker distinctiveness | use stronger site-specific workbench and trust cues |
| fallback | https://www.thewordfinder.com/anagram-solver/ | letter solver portal | yes | lots of related game help and filters | visual clutter and content density | broad keyword targeting | present filters more clearly and explain result limits better |
| fallback | https://www.anagrammer.com/solver | older-style utility | partial | direct solver behavior | dated interface and lower trust feel | weaker modern content framing | feel more current without adding clutter |

## 6. Feature Matrix

Fallback observations only.

| Feature | Rank 1 | Rank 2 | Rank 3 | Rank 4 | Rank 5 | Required for us | Our improvement |
|---|---|---|---|---|---|---|---|
| Tool above the fold | yes | yes | yes | yes | partial | yes | keep the tool dominant without portal clutter |
| Live preview | yes | mixed | mixed | mixed | mixed | yes | instant updates while typing |
| Copy button | rare | rare | rare | rare | no | no | not required because the job is reading candidate words, not exporting text |
| Clear/reset | mixed | mixed | mixed | mixed | mixed | yes | explicit reset or starter examples can reduce friction |
| Example inputs | rare | mixed | rare | rare | no | yes | provide chips like `listen`, `triangle`, and clue-based presets |
| Download/export | no | no | no | no | no | no | avoid speculative export features |
| Mobile UX | mixed | mixed | mixed | mixed | weak | yes | reduce stacked clutter and keep first action visible at 390px |
| Privacy note | rare | rare | rare | rare | no | yes | keep a visible local-processing note near the tool |
| Accessibility | mixed | mixed | mixed | mixed | weak | yes | preserve visible labels and predictable keyboard flow |
| Edge-case handling | mixed | mixed | mixed | mixed | weak | yes | handle empty, non-letter, and no-result states clearly |

## 7. UX Teardown

### Common winning patterns

- direct letter entry above the fold
- optional filters for clue fragments and word length
- grouped result lists that reward quick scanning

### Common friction

- too many surrounding dictionary links and side goals
- weak explanation of why no results appeared
- heavy portal navigation competing with the tool

### Fastest user path found

1. land on page and type letters immediately
2. narrow by known first, middle, or last letter if needed
3. scan the result list and use the answer

### Our must-win UX decisions

- Tool must appear above the fold.
- Core task must not require login.
- Example chips must help users start quickly.
- Mobile layout must avoid horizontal scrolling.
- Ads must not appear near primary actions.
- No-result and invalid-input states must explain what to try next.

## 8. SEO Teardown

| SEO item | Competitor pattern | Gap | Our requirement |
|---|---|---|---|
| Title | exact-match keyword with brand suffix | often generic portal wording | keep exact-match clarity and add a faster-use angle |
| Meta description | broad word-game helper copy | can sound interchangeable | mention fast clue-based filtering and local processing |
| H1 | usually `Anagram Solver` | little differentiation | keep exact H1 and differentiate in subtitle and content |
| Intro copy | mixed long portal intros | can delay task clarity | use short task-first intro |
| How it works | simple or scattered | often not tied to filters | explain length and pattern filters in 3 steps |
| Examples | common | often generic | include real puzzle-style examples |
| FAQ | common | often repetitive | answer dictionary limits, privacy, and clue filtering |
| Internal links | lots of portal links | distract from the task | keep only related tools that already exist |
| Schema | standard app/page schema | usually fine | only emit visible, supported schema |
| Canonical/indexing | portal pages are indexable | not relevant while draft | keep noindex until launch readiness |

## 9. Technical Observations

| Area | Competitor issue | Our requirement |
|---|---|---|
| Load speed | portal pages may carry extra JS and ad weight | keep hydration limited to the solver island |
| Client JS | some pages do more than the task needs | avoid extra feature bundles |
| Mobile layout | filters and result chips can become cramped | preserve roomy touch targets and stable wrapping |
| Accessibility | mixed labeling quality | maintain visible labels and clear state text |
| Privacy | many pages do not call out processing clearly | keep visible local-processing reassurance |
| Edge cases | no-result guidance is often thin | explain how to broaden or narrow the search |

## 10. Optional Reference Competitors

| Source keyword / reason | URL | Why included | What to borrow | What to avoid |
|---|---|---|---|---|
| best-known word portal pattern | https://word.tips/anagram-solver/ | common reference for filter-heavy anagram solving | rich clue filters and grouped scanning behavior | portal sprawl and too many competing links |
| simple game-helper pattern | https://wordfind.com/anagram-solver/ | strong puzzle/game framing | fast letter-entry orientation | navigation clutter |

## 11. Differentiation Strategy

### Product differentiation

Stay narrow: letters in, clue filters, results out. Do not grow into a general dictionary product in v1.

### UX differentiation

Make the first screen feel like a compact word-workbench with one clear task path instead of a content hub.

### Content differentiation

Use examples that explain how to narrow by known letters and be explicit about word-list limitations.

### Technical differentiation

Keep solving client-side, avoid raw-input analytics, and keep the island light.

## 12. Build Requirements From Research

### Required features

- letter input with instant result updates
- minimum length plus starts/contains/ends filters
- example entry points and clearer empty/no-result guidance

### Required content sections

- short intro
- how to use the filters
- realistic examples
- FAQ about word-list limits and privacy

### Required edge cases

- empty input
- non-letter characters
- repeated-letter puzzles
- no-result paths

### Required layout decisions

- tool-first first viewport
- no side card competing with the workbench
- supporting content below the tool

### Required tests

- filter behavior with known letter patterns
- repeated-letter handling
- empty and invalid input states

### Research-to-build trace

| Evidence | Decision | Implementation requirement |
|---|---|---|
| existing island already solves client-side from a static index | preserve local processing | keep analytics bucket-only and add visible privacy note near the tool |
| fallback competitor pages are broader than the task needs | win with a simpler workbench | keep the first screen compact and reduce non-tool chrome |
| Bing capture is blocked | do not call the site implementation-ready yet | keep implementation blocked unless the user approves fallback or code-only work |

## 13. Risks

### SEO risks

- broad word portals may outrank a smaller site unless the task-first UX is clearly better

### UX risks

- result chips can become noisy on mobile if grouping and spacing are weak

### Maintenance risks

- word-list expectations can drift if users assume official game-dictionary coverage

### Safety/privacy risks

- avoid ever sending raw letter input to analytics or external services
