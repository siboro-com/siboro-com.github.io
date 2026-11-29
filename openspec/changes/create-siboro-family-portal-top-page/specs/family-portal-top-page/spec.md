## ADDED Requirements

### Requirement: Top-level portal landing page
The system SHALL provide a top-level Siboro family portal page at the site root that introduces the portal purpose and primary navigation destinations.

#### Scenario: Visitor opens root URL
- **WHEN** a visitor opens the root URL
- **THEN** the system displays a Siboro family portal landing page
- **AND** the page includes navigational links to major family content paths

### Requirement: Initiator and branch navigation visibility
The system MUST make the initiator section discoverable from the top-level portal page without requiring users to know subdirectory paths in advance.

#### Scenario: Visitor looks for initiator information
- **WHEN** a visitor reads the top-level portal page
- **THEN** the page presents a visible link to the initiator-focused section in `pasiboro/`

