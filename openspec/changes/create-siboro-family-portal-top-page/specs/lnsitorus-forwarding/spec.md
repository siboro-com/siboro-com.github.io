## ADDED Requirements

### Requirement: Legacy path forwarding to canonical initiator page
The system SHALL forward requests for `lnsitorus/` to the canonical initiator page at `pasiboro/`.

#### Scenario: Visitor opens lnsitorus path
- **WHEN** a visitor opens `lnsitorus/`
- **THEN** the system forwards the visitor to `pasiboro/`

### Requirement: Forwarding preserves user comprehension
The system MUST keep forwarding behavior deterministic so users consistently reach the same canonical destination from the alias path.

#### Scenario: Repeat visits via alias path
- **WHEN** visitors repeatedly access `lnsitorus/`
- **THEN** each visit resolves to `pasiboro/` as the destination

