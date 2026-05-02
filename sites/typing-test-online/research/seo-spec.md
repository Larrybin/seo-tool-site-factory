# SEO Specification: Typing Test Online

## 1. URL

Preferred URL:

```text
https://seo-tool-typing-test-online.pages.dev/
```

Canonical URL:

```text
https://seo-tool-typing-test-online.pages.dev/
```

## 2. Metadata

Title:

```text
Typing Test Online - Fast WPM and Accuracy Check | TypeTest Online
```

Meta description:

```text
Take a fast typing test online, measure WPM, CPM, accuracy, and errors, and reset for another timed run without logging in.
```

H1:

```text
Typing Test Online
```

Hero subtitle:

```text
Start a timed typing test in your browser and review your speed, accuracy, and errors as soon as you finish.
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
  <section id="related-tools">...</section>
  <section id="faq">...</section>
</main>
<footer>
```

The exact block order can vary by layout recipe, but the test must be visible early and the page must not bury the core task under long SEO copy.

## 4. Content Blocks

### Intro

Write 80-120 words. Explain that the page provides a fast browser typing test, what the timer does, and how the result metrics are calculated. Avoid sales language and avoid keyword stuffing.

### How it works

Explain in 3 concise steps.

### Examples

Provide at least 5 realistic examples such as quick warmup runs, exam practice, accuracy checks, and 60-second speed checks.

### Use cases

Provide 4-6 practical use cases.

### FAQ

Include 5-8 concise FAQ items based on real user intent.

## 5. Internal Links

Related tools:

- typing speed test
- typing practice
- typing practice paragraph

Hub page:

- typing tools hub if available in the factory

## 6. Structured Data

Use JSON-LD only if the content is visible on the page.

Recommended candidates:

- WebSite
- WebPage
- SoftwareApplication or WebApplication
- FAQPage if FAQ is visible
- BreadcrumbList if there is a hierarchy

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

- Content reviewed.
- Tool tested.
- SEO audit passes P0.
- Performance audit has no severe regression.
- UI similarity risk reviewed.
- Canonical domain is configured.
