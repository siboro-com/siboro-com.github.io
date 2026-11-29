## Context

`/pasiboro` has a valid canonical role but currently lacks the depth and structure expected for a long-term heritage site. The plan requires V1 public sections, stable URLs, metadata consistency, and a functional search entry point while staying static-host friendly.

## Goals / Non-Goals

**Goals:**
- Deliver V1 pages for Home, Biography, Works, Archive, Legacy, Contribute, and Search.
- Establish a shared design language specific to the `/pasiboro` section.
- Store seed catalog content in structured files to support filtering/search and future expansion.
- Keep implementation maintainable without introducing a backend or build pipeline.

**Non-Goals:**
- Full private descendants area and access-control system in this change.
- Full multilingual rollout for all pages in this first implementation pass.
- Deep media ingestion pipeline and OCR automation.

## Decisions

### Decision 1: Use static multi-page architecture
Implement separate page routes for each IA section to keep URLs stable and content maintainable.

Alternatives considered:
- Single-page app with client routing. Rejected to avoid tooling overhead and preserve static simplicity.

### Decision 2: Use JSON seed datasets for catalog/search
Store works/archive metadata in JSON to support deterministic rendering and search logic while remaining portable.

Alternatives considered:
- Hardcode all catalog items directly in HTML only. Rejected due to poor scalability and reuse.

### Decision 3: Build a dedicated heritage CSS system
Create a `/pasiboro`-scoped style system with tokens, cards, timeline styles, and metadata badges.

Alternatives considered:
- Reuse generic site CSS only. Rejected because `/pasiboro` needs a stronger distinct archival identity.

### Decision 4: Keep search client-side
Implement lightweight client-side filtering over seed datasets for V1.

Alternatives considered:
- Server-backed search. Rejected as unnecessary complexity for current scale.

## Risks / Trade-offs

- [Client-side search may degrade with very large catalogs] -> Mitigation: paginate/index in later phases.
- [Unverified source summaries could be treated as final facts] -> Mitigation: include verification status labels.
- [Future multilingual requirement may require URL/content reshaping] -> Mitigation: keep content schema language-aware now.

## Migration Plan

1. Add shared `/pasiboro` assets (`css`, `js`) and data scaffolding.
2. Implement all V1 page routes with semantic markup and cross-navigation.
3. Populate seed content from verified plan notes into structured datasets.
4. Implement search page and filtering logic.
5. Run responsive/accessibility/link smoke checks.

Rollback:
- Revert `/pasiboro` page and asset additions as one unit if regressions appear.

## Open Questions

- Exact approach for private family content separation (protected path vs non-indexed static path).
- Timeline for multilingual page variants (`/id`, `/en`, `/ja`) after V1 launch.
