## ADDED Requirements

### Requirement: Dedicated V1 section routes
The system SHALL provide public V1 routes under `/pasiboro` for Home, Biography, Works, Archive, Legacy, Contribute, and Search.

#### Scenario: Visitor navigates site sections
- **WHEN** a visitor selects a primary section link
- **THEN** the visitor is taken to the corresponding dedicated route under `/pasiboro/`

### Requirement: Cross-page navigation consistency
The system MUST provide consistent navigation controls across `/pasiboro` pages.

#### Scenario: Visitor moves between pages
- **WHEN** a visitor navigates between `/pasiboro` section pages
- **THEN** each page includes links to the core sections and return path to portal root

