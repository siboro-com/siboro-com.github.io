## Context

The current site has a minimal top page and separate family-related content spread across directories. This change introduces a clearer portal entry experience and two path-specific behaviors: a dedicated `pasiboro/` page for the initiators (P. A. Siboro and L. N. Sitorus), and a legacy-friendly `lnsitorus/` path that forwards to `pasiboro/`.

Constraints:
- Static-site style repository (HTML/CSS/JS files in-place).
- Keep routing behavior simple and host-compatible (GitHub Pages/static hosting).
- Preserve existing public links while improving discoverability.

## Goals / Non-Goals

**Goals:**
- Provide a clear top-level family portal entry page with navigation to key family sections.
- Define a canonical initiator page at `pasiboro/`.
- Ensure users reaching `lnsitorus/` are forwarded to `pasiboro/`.
- Keep structure understandable for future family-branch expansion.

**Non-Goals:**
- Full redesign of all existing branch sub-sites (`siboro/`, `sirajabatak/`, `sitorus/`).
- Backend-driven routing or server-side rewrite infrastructure.
- Major content migration across unrelated pages in this change.

## Decisions

### Decision 1: Keep the top page as the portal index
Use `index.html` as the canonical portal entry rather than introducing a second root landing file. This minimizes URL churn and keeps existing visitors on the established entry point.

Alternatives considered:
- Add a separate `portal.html` and redirect root to it. Rejected due to unnecessary indirection and link maintenance overhead.

### Decision 2: Model initiator content as a dedicated subdirectory page
Implement `pasiboro/` as a standalone page path (`pasiboro/index.html`) so it is directly linkable, readable, and expandable.

Alternatives considered:
- Keep initiator content inline on the root page only. Rejected because it weakens information architecture and makes future section growth harder.

### Decision 3: Forward `lnsitorus/` to the canonical `pasiboro/` path
Use client-side/static-compatible forwarding at `lnsitorus/index.html` to direct visitors to `pasiboro/` while preserving a meaningful legacy entry path.

Alternatives considered:
- Duplicate content in both directories. Rejected due to drift risk and duplicated maintenance.
- Depend on host-level redirects only. Rejected because portability across static hosts is less predictable.

## Risks / Trade-offs

- [Static redirect behavior varies by browser/host rendering details] -> Mitigation: use conservative forwarding markup/script and verify direct navigation to `lnsitorus/`.
- [Navigation clutter on the top page] -> Mitigation: keep top-page structure minimal and prioritize the initiator path plus primary family links.
- [Canonical path confusion between `lnsitorus/` and `pasiboro/`] -> Mitigation: explicitly label `pasiboro/` as canonical in page content and links.

## Migration Plan

1. Add/update top-page portal content and links.
2. Create/update `pasiboro/index.html` with initiator content.
3. Create `lnsitorus/index.html` forwarding to `pasiboro/`.
4. Smoke-test direct URL access for `/`, `/pasiboro/`, and `/lnsitorus/`.

Rollback:
- Revert the three touched paths (`index.html`, `pasiboro/`, `lnsitorus/`) to previous revisions if navigation or forwarding causes regressions.

## Open Questions

- Should `lnsitorus/` forwarding be immediate or include a short explanatory interstitial page?
- Do we want bilingual content (Indonesian + English) on the new portal/initiator pages in this same change or a follow-up change?
