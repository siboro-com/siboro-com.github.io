## 1. Top Page Portal

- [x] 1.1 Update `index.html` to present the Siboro family portal as the top-level landing page with clear purpose text.
- [x] 1.2 Add visible top-page navigation links to key family content, including `pasiboro/` as the initiator section.
- [x] 1.3 Ensure the top page communicates `pasiboro/` as the canonical initiator destination.

## 2. Initiator Subdirectory Page

- [x] 2.1 Create or update `pasiboro/index.html` as a dedicated initiator page.
- [x] 2.2 Add explicit initiator content naming P. A. Siboro and L. N. Sitorus.
- [x] 2.3 Include return/portal navigation links between `pasiboro/` and the top page.

## 3. lnsitorus Forwarding

- [x] 3.1 Create `lnsitorus/index.html` with static-host-compatible forwarding to `pasiboro/`.
- [x] 3.2 Ensure forwarding behavior is deterministic for repeated direct visits to `lnsitorus/`.
- [x] 3.3 Add minimal fallback content/link on `lnsitorus/` in case automatic forwarding is unavailable.

## 4. Verification

- [x] 4.1 Smoke-test `/` to confirm landing-page content and required navigation links render correctly.
- [x] 4.2 Smoke-test `/pasiboro/` to confirm initiator content and canonical-path communication are present.
- [x] 4.3 Smoke-test `/lnsitorus/` to confirm it forwards to `/pasiboro/` and fallback remains usable.
