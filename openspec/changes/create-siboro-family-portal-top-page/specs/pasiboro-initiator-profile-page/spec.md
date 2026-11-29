## ADDED Requirements

### Requirement: Initiator profile page at pasiboro path
The system SHALL provide a dedicated initiator profile page under `pasiboro/` that identifies P. A. Siboro and L. N. Sitorus as initiators of the Siboro family.

#### Scenario: Visitor opens pasiboro path
- **WHEN** a visitor opens `pasiboro/`
- **THEN** the system renders a dedicated initiator profile page
- **AND** the page explicitly names P. A. Siboro and L. N. Sitorus as initiators

### Requirement: Canonical path communication
The system MUST present `pasiboro/` as the canonical location for this initiator content to avoid ambiguity with alias paths.

#### Scenario: Visitor arrives on initiator page
- **WHEN** a visitor is viewing the `pasiboro/` page
- **THEN** the page content indicates it is the canonical initiator destination

