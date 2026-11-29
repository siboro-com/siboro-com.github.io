# family-navigation-hub Specification

## Purpose
TBD - created by archiving change transform-family-web-portal. Update Purpose after archive.
## Requirements
### Requirement: Centralized branch navigation
The system SHALL provide a dedicated navigation hub section linking to major family branch destinations and key resources.

#### Scenario: Visitor searches for branch destinations
- **WHEN** a visitor needs to access branch-specific pages
- **THEN** the homepage provides a clearly labeled hub with links to major family branches

### Requirement: Legacy path visibility
The system MUST expose legacy path access without making it the canonical destination for initiator content.

#### Scenario: Visitor needs legacy alias access
- **WHEN** a visitor looks for legacy path references
- **THEN** the homepage includes `lnsitorus/` as an alias
- **AND** the homepage clearly marks `pasiboro/` as canonical

