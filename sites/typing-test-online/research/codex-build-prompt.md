# Codex Build Prompt: Typing Test Online

Use the SEO Tool Site Factory skill.

Short trigger:

```text
继续实现 typing-test-online
```

If the user sends that short trigger, treat it as approval to switch from completed research into `implement` mode for this site. Read this file and the research files below before editing implementation files.

Build or improve the site for:

```text
site-id: typing-test-online
primary keyword: typing test online
category: tester
locale: en
market: US
mode: implement
```

Read these files first:

```text
sites/typing-test-online/research/keyword-intent.md
sites/typing-test-online/research/competitor-research.md
sites/typing-test-online/research/product-requirements.md
sites/typing-test-online/research/seo-spec.md
sites/typing-test-online/research/ux-spec.md
sites/typing-test-online/research/design-direction.md
sites/typing-test-online/research/design-review.md
sites/typing-test-online/research/acceptance-tests.md
sites/typing-test-online/research/implementation-trace.md
sites/typing-test-online/research/status.md
sites/typing-test-online/research/launch-review.md
```

## Decision frame

Use this prompt as a working decision frame, not a checklist dump.

```text
Skill = product strategy philosophy + minimal complete workflow + necessary repository facts
```

- User job: Take a web-based typing test and get a result quickly.
- Winning angle: A cleaner tool-first typing test with obvious timer, prompt, and result state.
- Launch constraint: Keep indexing disabled until implementation, browser QA, performance validation, trace audit, and launch review are complete.
- Evidence used: Bing Webmaster top 10 rows for `typing test online`; current site scaffold; shared typing island; shared typing engine.
- Decisions made: Build as a standalone site; use the first five Bing rows as primary competitors; implement a quiet assessment-console direction instead of a speed-dashboard clone.
- Implementation implications: Keep the typing workbench dominant in the first viewport, avoid login/certificate/course detours, keep analytics bucketed, and do not send typed text to analytics or a server.
- Deferred items: post-implementation browser screenshots, interaction QA, performance audit, implementation trace, and launch review.

Before editing code, make sure the current run can answer:

- What user job is this site solving?
- What ranking or product gap makes this site worth building?
- What evidence changed the implementation plan?
- What is still deferred, and why?

Operating mode:

- Default mode for this prompt is `implement`.
- Use `post-ui-review` after meaningful UI changes when the next task is review-only.
- Use `repair-gate` when a previous run failed a specific gate and needs targeted fixes.
- Use `launch-review` for final readiness inspection without implementation edits.
- If the user only asks for research, switch to `research-only` and do not edit implementation files.
- If any gate is blocked, switch to `audit` or `repair-gate` and report the blocker instead of pushing through.

Phase protocol:

```text
Phase 1: research gate
Phase 2: design gate
Phase 3: implementation gate
Phase 4: post-UI QA gate
Phase 5: launch review gate
```

For the active phase, record:

```text
Current phase:
Allowed writes:
Required evidence:
Exit criteria:
Blockers/deferred:
```

Do not mix phases silently. Research and design records must guide implementation, not be written after implementation as justification.

Before implementing product or UI, verify `competitor-research.md` has the Bing Webmaster top 5:

- If missing, follow `/Users/bin/.codex/skills/seo-demand-validation/SKILL.md` for Bing Webmaster Keyword Research.
- Use `/Users/bin/.codex/skills/web-access/SKILL.md` for logged-in browser access and run its CDP preflight before browser/network actions.
- Search the exact primary keyword in Bing Webmaster Keyword Research with date range `3M`.
- Use the `Top 10 url ranking on this keyword` table and record the first 5 rows.

Bing capture gate:

- `competitor-research.md` must include `Bing Webmaster Capture Attempt`.
- Valid statuses are `captured`, `blocked-with-evidence`, `not-attempted`, and `user-approved-skip`.
- Use `captured` only when the Bing Webmaster ranking table was actually read.
- Use `blocked-with-evidence` only when an actual attempt exists with attempted URL, timestamp, blocker text or screenshot/artifact, and missing permission/login state.
- Use `not-attempted` when no Bing Webmaster attempt was made. Do not call this blocked.
- Use `user-approved-skip` only when the user explicitly approves skipping Bing Webmaster. Record the approval context.
- Do not substitute a generic public SERP for the Bing Webmaster top 5. Public SERP results may be listed only as low-confidence fallback references.
- If status is `blocked-with-evidence`, stop before implementation unless the user explicitly approves fallback implementation or asks for code-only work.
- If status is `not-attempted`, stop before implementation unless the user explicitly asks for code-only work.

Bing readiness caps:

- `captured`: no automatic research cap from Bing source.
- `blocked-with-evidence`: `Research readiness <= 7`, `Research status: READY_WITH_FALLBACK` or `BLOCKED`, and implementation requires explicit fallback approval.
- `not-attempted`: `Research readiness <= 3`, `Research status: NOT_ATTEMPTED`, and implementation is blocked.
- `user-approved-skip`: record approval context and keep `Launch status: DRAFT_ONLY` until manual review.

STOP: Claims without evidence do not satisfy this gate.

Research completion gate:

Before implementation, verify these files contain keyword-specific decisions:

```text
sites/typing-test-online/research/keyword-intent.md
sites/typing-test-online/research/competitor-research.md
sites/typing-test-online/research/product-requirements.md
sites/typing-test-online/research/seo-spec.md
sites/typing-test-online/research/ux-spec.md
sites/typing-test-online/research/design-direction.md
sites/typing-test-online/research/design-review.md
sites/typing-test-online/research/acceptance-tests.md
sites/typing-test-online/research/status.md
sites/typing-test-online/research/brief.v2.draft.yaml
sites/typing-test-online/research/codex-build-prompt.md
```

`implementation-trace.md` may exist before implementation with `Trace status: pending-implementation`. It is not required to be complete before implementation starts, but it must be completed after implementation before the work is called implementation-complete.

Do not proceed from competitor research directly into implementation unless the user explicitly asked for competitor research only. If any file cannot be completed yet, add `Deferred:` inside that file with the reason, missing evidence, and next action.

Research quality rules:

- Do not count a file as complete just because it exists.
- Do not count placeholders, empty tables, generic boilerplate, or copied template text as completed research.
- Do not count `Deferred:` as valid unless it includes blocker, missing evidence, impact, and next action.
- Do not use unsupported readiness scores.
- Completed research must include evidence used, decisions made, implementation implications, and deferred items across the research set.

Run before implementation when available:

```bash
pnpm site research-audit typing-test-online
```

Implementation edit gate:

Do not edit implementation files until the research completion gate is satisfied, unless the user explicitly asks for code-only work or an emergency bug fix.

Before the gate is satisfied, allowed writes are limited to:

```text
sites/typing-test-online/research/*
sites/typing-test-online/research/brief.v2.draft.yaml
```

Blocked before the gate:

```text
apps/**
packages/**
scripts/**
sites/typing-test-online/brief.yaml
sites/typing-test-online/site.config.yaml
sites/typing-test-online/tool.config.yaml
sites/typing-test-online/theme.config.yaml
sites/typing-test-online/layout.config.yaml
sites/typing-test-online/content/**
sites/typing-test-online/messages/**
```

Default implementation write scope:

```text
sites/typing-test-online/**
apps/site/src/features/<tool-id>/**
packages/tools/<tool-id>/**
renderer registry when needed
```
