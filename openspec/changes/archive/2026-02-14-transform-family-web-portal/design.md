## Context

The codebase is a static website with simple HTML/CSS pages and several family branch directories. The homepage is currently minimal and functionally correct but lacks strong visual structure and does not communicate a polished family-portal identity.

Constraints:
- Static hosting compatibility (no backend routing requirements).
- Preserve existing links and directory-based structure.
- Keep implementation maintainable without introducing heavy build tooling.

## Goals / Non-Goals

**Goals:**
- Deliver a visually compelling homepage that feels intentional and modern.
- Create clear, discoverable navigation to branch pages and initiator content.
- Improve mobile responsiveness, semantic structure, and accessibility.
- Keep `lnsitorus/` forwarding behavior deterministic with graceful fallback.

**Non-Goals:**
- Rebuild every branch directory page in this change.
- Introduce SPA frameworks, bundlers, or server-side rendering.
- Add account systems or dynamic backend features.

## Decisions

### Decision 1: Use a custom portal style layer for identity
Create a dedicated CSS visual system (variables, gradients, cards, layout primitives) instead of continuing Bootstrap example defaults.

Alternatives considered:
- Minor tweak of existing Bootstrap example styling. Rejected due to limited design impact and template-like look.

### Decision 2: Keep architecture as static multi-page HTML
Implement enhancements in plain HTML/CSS with light progressive enhancement to remain host-agnostic and easy to maintain.

Alternatives considered:
- Introduce a JavaScript framework and component system. Rejected as unnecessary for current static content scope.

### Decision 3: Structure homepage into narrative sections
Use clear sections (hero, branch hub, initiator story, call-to-action) to guide exploration and reduce cognitive load.

Alternatives considered:
- Single dense content block with many links. Rejected because it hurts discoverability and perceived quality.

### Decision 4: Preserve legacy path with improved fallback
Keep `lnsitorus/` forwarding with meta-refresh plus `location.replace`, and maintain readable fallback text/link.

Alternatives considered:
- Remove alias path entirely. Rejected because it may break existing bookmarks/shared links.

## Risks / Trade-offs

- [Bolder styling may conflict with legacy expectations] -> Mitigation: keep all legacy content links available and prioritize readability.
- [Static page growth can become harder to maintain] -> Mitigation: organize CSS variables/components and semantic sections for easier extension.
- [Animation or decorative effects may impact performance] -> Mitigation: use lightweight CSS effects and avoid heavy JS.

## Migration Plan

1. Add new portal-focused CSS file and adopt it on `index.html`.
2. Restructure homepage content into intentional sections and navigation groups.
3. Update `pasiboro/index.html` to match portal quality and navigation language.
4. Keep `lnsitorus/index.html` redirect behavior and improve fallback consistency.
5. Verify desktop/mobile readability and core path flows.

Rollback:
- Revert modified pages and remove the new style asset if regressions occur.

## Open Questions

- Should the heritage section include media (photos/documents) now or in a follow-up change?
- Should branch pages be progressively restyled in subsequent changes for a fully consistent portal experience?
