## ADDED Requirements

### Requirement: Shared metadata schema for catalog items
The system SHALL represent works and archive seed items using consistent metadata fields.

#### Scenario: Visitor inspects catalog entries
- **WHEN** catalog items are displayed on Works or Archive pages
- **THEN** each item includes title, type, date/year, summary, and source/provenance context

### Requirement: Verification visibility
The system MUST expose verification status for catalog items where applicable.

#### Scenario: Visitor reads an item with pending verification
- **WHEN** an item is not fully verified
- **THEN** the item clearly indicates pending verification status

