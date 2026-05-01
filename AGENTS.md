# Agent Instructions

This repository is an Astro-based static SEO tool-site factory. Each site is a site pack under `sites/<site-id>/`, shared tool logic lives in `packages/tools/*`, and interactive tool UI lives in `apps/site/src/features/*`.

When creating, improving, repairing, or auditing a keyword-driven SEO utility site, read and follow `.codex/skills/seo-tool-site-factory/SKILL.md` before editing implementation files. The skill is the source of truth for research gates, design gates, implementation scope, validation commands, and launch readiness.

Follow these rules when editing code:

1. Do not bypass YAML schema validation in `packages/site-core`.
2. Do not hard-code site IDs, domains, analytics IDs, ad IDs, verification tokens, or canonical URLs inside Astro pages.
3. Use `SITE_ID` through the CLI for dev/build/deploy.
4. Do not manually write sitemap, robots, ads.txt, IndexNow key files, or verification files in page components.
5. Do not place ads near primary actions such as Convert, Download, Copy, Start, Upload, or Retry.
6. Do not include raw user input, uploaded file content, typed text, or spellcheck text in analytics events.
7. Keep tool island UI and tool shell separate: `apps/site/src/features/<tool-id>/` owns interaction; `apps/site/src/tool-shells/`, recipes, and block variants own page-level presentation.
8. Pure tool logic belongs under `packages/tools/<tool-id>/` and should stay independent from UI rendering.
9. Site identity, content, integrations, launch state, and theme belong under `sites/<site-id>/`.
10. Do not restore a generic universal homepage renderer. `layout.config.yaml` selects recipes, zones, block variants, and tool shell variants.
11. Prefer existing recipes and block variants. Add new shared recipe-level UI only when the approved structural plan requires it.

Before implementation:

1. Create or update the required research files for the site, including keyword intent, competitor research, product requirements, SEO spec, UX spec, design direction, design review, acceptance tests, `status.md`, `brief.v2.draft.yaml`, and `codex-build-prompt.md`.
2. Run `pnpm site research-audit <site-id>` when the command is available, and fix P0 issues before editing implementation files.
3. Do not edit `apps/**`, `packages/**`, `scripts/**`, or site implementation YAML/content until the research and design gates are satisfied, unless the user explicitly requests a code-only change or emergency bug fix.
4. Before visual UI work, read and satisfy `sites/<site-id>/research/design-direction.md` and `sites/<site-id>/research/design-review.md`.

After implementation:

1. Update `sites/<site-id>/research/implementation-trace.md` so research decisions are mapped to implementation changes and validation evidence.
2. Record post-UI evidence in research files after meaningful UI changes: desktop screenshot, 390px mobile screenshot, task path, interaction QA, design review findings, fixes, and remaining issues.
3. Run the smallest validation set that matches the change. For a completed site implementation, run:

```bash
pnpm site research-audit <site-id>
pnpm site check <site-id>
pnpm site build <site-id>
pnpm seo audit <site-id>
pnpm seo lint-content <site-id>
pnpm perf audit <site-id>
pnpm site ui-audit <site-id>
pnpm site trace-audit <site-id>
pnpm site launch-review <site-id>
```

4. Run `pnpm ops report` after adding or changing multiple sites.
5. Fix P0 issues before calling work complete. Summarize any P1/P2 tradeoffs.

Launch and indexing rules:

1. New sites must start as draft and non-indexable:

```yaml
lifecycle:
  status: draft

indexing:
  allowIndex: false
  mode: disallow
```

2. Do not enable indexing until research, content review, design review, tool behavior, SEO audit, performance audit, UI similarity review, trace audit, and launch review are complete.
3. Only change a site to indexable when launch status is explicitly `READY_TO_INDEX` and explicit indexing approval is recorded.

V1 intentionally avoids complex admin, permissions, and approval workflows. Prefer CLI + YAML + generated reports.
