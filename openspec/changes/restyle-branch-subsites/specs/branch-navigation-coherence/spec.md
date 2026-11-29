## ADDED Requirements

### Requirement: Bidirectional navigation between portal and branches
The system SHALL provide explicit links from each branch landing page back to the portal and from the portal to each branch.

#### Scenario: Visitor enters a branch from the portal
- **WHEN** a visitor opens a branch landing page
- **THEN** the page includes a clear route back to the portal homepage

### Requirement: Stable branch link targets
The system MUST preserve branch landing route stability during visual restyling.

#### Scenario: Visitor uses existing branch URL
- **WHEN** a visitor uses an existing branch landing URL
- **THEN** the branch page still resolves correctly after restyling

