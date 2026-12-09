# Architecture rules

- Keep marketplace authentication inside its lazy route boundary so the public portfolio does not download or initialize account services.
- Keep portfolio backgrounds static and lightweight to avoid continuous rendering work during scrolling.
- Keep portfolio management authentication in the lazy admin route; public portfolio data uses unauthenticated REST reads so account services stay out of the homepage bundle.
- Store portfolio content separately from marketplace listings and enforce owner-only mutations with a protected role table and database function; never derive privileges from client storage or user-editable metadata.
- Record anonymous portfolio page views without persistent identifiers or personal information, and restrict activity reads to the portfolio owner.
- Keep public identity and services in portfolio-content.json, shared by React and the discovery generator, so visible copy and crawler content stay aligned.
- Run sync:discovery after portfolio copy, contact, project, or route changes; builds run it automatically using public active-project reads, with a checked-in snapshot when unavailable. Owner database edits update React immediately but require republishing to refresh static crawler files.
- Keep the generated metadata, JSON-LD, noscript content, robots.txt and sitemap.xml aligned with public content; never include private admin or password-reset routes in the sitemap.
- Use bun.lock as the sole dependency lockfile so installs and security scans resolve the same versions without stale npm or binary Bun locks.
- Read other marketplace users' display names only through get_marketplace_names; full profile reads stay owner-scoped so seller labels never require public profile access.
- Keep portfolio-photo browsing bound to the portfolio owner's identity; public photos pass through a no-store endpoint that checks current publication on every request, so hiding or removing a photo revokes access without exposing signed storage links. Owner previews use authenticated downloads.