## Why

The portal currently lacks a dedicated top page that clearly introduces the Siboro family line and its initiators. We need a simple, explicit entry structure now so visitors can reach the core family content and legacy naming paths reliably.

## What Changes

- Create a top-level Siboro family portal page as the primary entry point.
- Add a `pasiboro/` subdirectory page focused on P. A. Siboro and L. N. Sitorus as initiators of the Siboro family.
- Add a `lnsitorus/` subdirectory route that forwards users to `pasiboro/`.
- Update navigation/link structure so the top page and subdirectory pages are discoverable and consistent.

## Capabilities

### New Capabilities

- `family-portal-top-page`: Provide a clear top-level landing page for the Siboro family portal and its primary navigation.
- `pasiboro-initiator-profile-page`: Provide a dedicated page in `pasiboro/` for P. A. Siboro and L. N. Sitorus as initiators.
- `lnsitorus-forwarding`: Provide forwarding behavior from `lnsitorus/` to `pasiboro/`.

### Modified Capabilities

<!-- None -->

## Impact

- `index.html`: top-page content and navigation updates.
- `pasiboro/` (new or updated files): initiator-focused page content.
- `lnsitorus/` (new or updated files): forwarding behavior to `pasiboro/`.
- Public URL behavior for top-level and subdirectory navigation.
