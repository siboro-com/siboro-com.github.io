## Context

The portal root is now modernized, but branch directory landing pages remain visually inconsistent. This creates a fragmented user experience when moving from the portal to branch content.

Constraints:
- Preserve existing branch assets and links.
- Keep implementation static-host friendly and lightweight.
- Avoid introducing build pipelines or framework dependencies.

## Goals / Non-Goals

**Goals:**
- Align branch landing pages with the portal’s visual tone and hierarchy.
- Standardize branch-page structure (header, summary, actions, navigation).
- Ensure mobile responsiveness and readable semantics across branch pages.

**Non-Goals:**
- Full redesign of all deep branch content pages and tools.
- Data model or backend changes.
- Rewriting legacy visualization scripts.

## Decisions

### Decision 1: Add a shared branch stylesheet
Use one shared CSS layer for branch pages to avoid style drift and reduce maintenance.

Alternatives considered:
- Per-page independent CSS. Rejected due to likely divergence.

### Decision 2: Keep branch pages static and incremental
Focus on landing-page polish and navigation consistency, while leaving deep branch utilities intact.

Alternatives considered:
- Full branch-site rewrite. Rejected as high effort for limited immediate value.

### Decision 3: Standardize page skeleton
Adopt a common section pattern: branch hero, highlights/resources, and navigation back to portal.

Alternatives considered:
- Retain heterogeneous layouts. Rejected because consistency is the primary objective.

## Risks / Trade-offs

- [Style updates may unintentionally affect branch-specific embeds] -> Mitigation: scope CSS to branch layout containers.
- [Partial redesign may expose inconsistencies in deeper pages] -> Mitigation: constrain scope to landing pages and track follow-up work.
- [Link regressions during restructuring] -> Mitigation: explicit smoke-checks for all portal/branch routes.

## Migration Plan

1. Add shared branch stylesheet aligned with portal tokens.
2. Refactor each branch landing page to the shared section structure.
3. Add/verify bidirectional navigation links (portal <-> branch).
4. Verify responsive behavior and route integrity.

Rollback:
- Revert branch landing pages and shared branch stylesheet together if issues appear.

## Open Questions

- Should each branch retain a unique accent color while sharing structure?
- Should branch pages include shared historical timeline blocks in this change or a later one?
