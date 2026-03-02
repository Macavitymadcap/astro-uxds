# Accessibility & WCAG AA – Intro Guide for Developers

This document introduces **WCAG Level AA accessibility fundamentals** for developers who are *not front-end specialists*. It focuses on practical guidance, common issues, and how to check compliance. It is intended to apply to **vanilla HTML/CSS** as well as component systems like **Astro UXDS** and their design tokens.

## What is WCAG and Level AA?

The **Web Content Accessibility Guidelines (WCAG)** are international recommendations developed by W3C to make web content accessible to people with disabilities and usable in different contexts. WCAG success criteria are grouped into three levels:  
- **A** – basic accessibility  
- **AA** – broader accessibility (common legal/industry minimum)  
- **AAA** – highest accessibility (not required for most cases)  

**Level AA** is the typical target for public-facing websites and applications; it includes both Level A and AA success criteria. ([W3C WCAG Quick Reference](https://www.w3.org/WAI/WCAG22/quickref/))

Useful references:  
- **MDN Accessibility guides** – accessible explanation of key concepts.  
- **ARIA Authoring Practices Guide** – patterns for accessible widgets.

---

## Contrast

*Guidelines that apply to both vanilla UI and Astro UXDS tokens.*

### What to check

At Level AA, text and images of text must meet **contrast minimums** so that content is readable to users with low vision.  
- **Text contrast ratio of at least 4.5:1** for normal text.  
- **Large text** (over ~18pt) has a lower ratio requirement (3:1).  
- **Non-text UI controls and graphical objects** must have contrast against adjacent colors.

### Astro UXDS & tokens

Astro design tokens include **carefully chosen color palettes** intended to meet WCAG AA contrast levels by default; using these system tokens is the primary way to ensure contrast compliance across components. Refer to the Astro design token documentation for recommended token usage.

### How to test

- **Automated tools:** e.g., Axe, WAVE, Lighthouse.  
- **Manual check:** use contrast checker tools for each foreground/background combination.

---

## Keyboard Use

### What to check

Ensure all interactive UI objects can be operated via keyboard alone (Tab, Shift+Tab, Enter/Space), and **no keyboard traps** are present.  
- Focus order must match **visual order**.  
- Interactive regions like menus or dialogs should be navigable and dismissable via keyboard.

### Astro UXDS focus patterns

Astro design system patterns include guidance for **focus states and keyboard navigation**; consider any custom interactive UI built with Astro UXDS components and ensure:
- Tab stops are present on all actionable elements.
- Keyboard navigation order matches visual grouping.

Astro UXDS patterns (e.g., *focus state, navigation*) list design considerations for interaction patterns. :contentReference[oaicite:1]{index=1}

### How to test

- Navigate with **Tab/Shift+Tab** only.
- Verify all controls are reachable and operable.

---

## Focus

### What to check

A visible **focus indicator** must exist for keyboard navigation. Focus styles should:
- Be **distinct and perceivable**.
- Provide adequate contrast and not be hidden by design.

### Astro UXDS specifics

Astro UXDS includes guidance on focus behavior in multilayer UI patterns. Using Astro design tokens for focus states ensures consistency; custom styling should maintain visibility. :contentReference[oaicite:2]{index=2}

---

## Semantic HTML

### What to check

Use semantic HTML elements to convey structure and meaning:
- Headings (`<h1>`–`<h6>`), lists (`<ul>`/`<ol>`), forms (`<label>` with inputs).
- Landmarks (`<main>`, `<nav>`, `<footer>`).

### Astro UXDS components

Where possible, use Astro UXDS components that already emit **accessible markup** (semantic roles, HTML elements, and built-in ARIA). Review the specification and Storybook of each component to confirm semantics.

---

## ARIA & Labels

### When to use ARIA

Apply ARIA only when native HTML semantics are insufficient. ARIA roles like `aria-label`, `aria-labelledby`, or `aria-hidden` help assistive technologies interpret UI:

- Use `aria-label` on icon-only buttons.
- Use `aria-live` regions for dynamic content announcements.

### Astro UXDS & ARIA

Many Astro UXDS components include **ARIA attributes and best-practice support** for keyboard and assistive technology usage (e.g., modals, tabs, skip links). Using these instead of raw custom components can reduce implementation burden. 

---

## Accessibility in the Context of Astro UXDS

Astro UXDS itself is a **design system** that combines UX patterns, HTML/CSS guidance, and components tailored for consistent interfaces. It is built with accessibility considerations embedded in its patterns and tokens, but it does _not_ replace the need for accessibility testing and validation.

### Built-in AX Principles

Astro UXDS guidance and compliance documentation references standards like **WCAG and other UX best practices** for high-quality interactions and information display.

### Using Astro UXDS Components

- When using the official **Web Components** (if available from Astro UXDS), prefer these over custom equivalents because they include accessible behaviors.
- Check each component’s **Storybook/specification** for:
  - keyboard behavior,
  - ARIA roles,
  - focus management,
  - semantic HTML usage.

Reference the official Astro UXDS component documentation for component semantics and accessibility notes, where present. 

### Design Tokens & Accessibility

- The **design token palette** is curated to enforce color and typography consistency that supports accessibility. Tokens like **color.background.interactive** or **button-color-text** help maintain sufficient contrast and consistent UI appearance. 
- Use tokens for states like focus, hover, disabled, and active to ensure consistent accessibility behavior across components.

---

## How to Check Compliance

### Automated testing

- **Browser extensions**: Axe, WAVE, Lighthouse.
- **CLI tools**: Pa11y, axe-core.

### Manual testing

- Keyboard navigation testing.
- Screen reader testing (NVDA, VoiceOver).

### Documentation & references

- **W3C WCAG Quickref** – testable success criteria.
- **ARIA Authoring Practices Guide** – interactive widget patterns.

---

## Useful Links

- **WCAG Quick Reference (W3C)**: https://www.w3.org/WAI/WCAG22/quickref/
- **ARIA Authoring Practices Guide** – pattern reference.
- **Astro UXDS official site** – components, guidelines, and patterns. 
- **Accessible Astro ecosystem** – accessible components for Astro projects. 

> This is a **living document** intended to be expanded with examples, code snippets, and Astro UXDS specifics.