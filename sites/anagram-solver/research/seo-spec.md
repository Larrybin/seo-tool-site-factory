# SEO Specification: Anagram Solver

## 1. URL

Preferred URL:

```text
https://anagram-solver.com/
```

Canonical URL:

```text
https://anagram-solver.com/
```

## 2. Metadata

Title:

```text
Anagram Solver - Find words from letters fast
```

Meta description:

```text
Use this anagram solver to find words from scrambled letters fast. Filter by length or clue pattern and keep your letter search private in your browser.
```

H1:

```text
Anagram Solver
```

Hero subtitle:

```text
Enter your letters, narrow the list with clue filters, and find likely words fast.
```

## 3. Page Structure

```html
<header>
<main>
  <section id="hero">...</section>
  <section id="tool">...</section>
  <section id="examples">...</section>
  <section id="how-it-works">...</section>
  <section id="use-cases">...</section>
  <section id="faq">...</section>
</main>
<footer>
```

The tool must stay visible early and the page must not bury the task under long copy.

## 4. Content Blocks

### Intro

Write 80-120 words. Explain that the page helps users turn letters into possible words and narrow by known clue fragments.

### How it works

Explain in 3 concise steps: enter letters, use filters, scan results.

### Examples

Provide at least 5 realistic examples such as `listen -> silent`, `triangle -> relating`, and clue-based narrowing cases.

### Use cases

Provide 4-6 practical use cases tied to crosswords, racks, puzzle practice, and casual word games.

### FAQ

Include 5-8 concise FAQ items covering anagram definition, word-list limits, filters, privacy, and why some expected words may not appear.

## 5. Internal Links

Related tools:

- only existing word or text tools already present in the repo
- no broken future links

Hub page:

- none required in v1

## 6. Structured Data

Use JSON-LD only if the content is visible on the page.

Recommended candidates:

- WebSite
- WebPage
- SoftwareApplication
- FAQPage if the FAQ remains visible

Do not add fake reviews, fake ratings, hidden FAQ, or misleading schema.

## 7. Indexing

Draft requirement:

```yaml
lifecycle:
  status: draft
indexing:
  allowIndex: false
  mode: disallow
```

Launch requirement:

- Bing evidence captured or explicitly bypassed by user
- content reviewed
- tool tested
- SEO audit passes P0
- performance audit has no severe regression
- UI similarity risk reviewed
- canonical domain configured
