## ADDED Requirements

### Requirement: Search across works and archive
The system SHALL provide a search page that filters works and archive seed items by free-text query.

#### Scenario: Visitor searches by keyword
- **WHEN** a visitor enters a keyword on `/pasiboro/search/`
- **THEN** matching items from works and archive datasets are listed

### Requirement: Empty and no-result states
The system MUST provide clear guidance when no query is entered or no items match.

#### Scenario: Visitor submits unmatched query
- **WHEN** the search query has no matches
- **THEN** the interface shows a no-results message and invites broader keywords

