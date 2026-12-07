# Architecture rules

- Keep marketplace authentication inside its lazy route boundary so the public portfolio does not download or initialize account services.
- Keep portfolio backgrounds static and lightweight to avoid continuous rendering work during scrolling.
- Keep portfolio management authentication in the lazy admin route; public portfolio data uses unauthenticated REST reads so account services stay out of the homepage bundle.
- Store portfolio content separately from marketplace listings and enforce owner-only mutations with a protected role table and database function; never derive privileges from client storage or user-editable metadata.
- Record anonymous portfolio page views without persistent identifiers or personal information, and restrict activity reads to the portfolio owner.
- Keep the static portfolio noscript fallback in index.html aligned with publicly rendered content; account controls and database changes do not automatically update this snapshot.
- Use bun.lock as the sole dependency lockfile so installs and security scans resolve the same versions without stale npm or binary Bun locks.