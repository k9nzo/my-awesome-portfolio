# Portfolio owner controls

## Dependency security

- [x] Apply production dependency scanner fixes, including the fixed react-router-dom release, and verify resolved versions.
- [x] Apply available development-tool fixes without overriding dependency ranges.
- [ ] Fix remaining development-only esbuild advisory — drizzle-kit's latest release still requires an obsolete loader pinned to vulnerable esbuild; no compatible upstream fix is available.
- [ ] Fix remaining development-only postcss-selector-parser advisory — @tailwindcss/typography's latest release still pins version 6.0.10; no compatible upstream fix is available.

## Static-reader access

- [x] Add descriptive portfolio metadata and a semantic no-JavaScript version of the current public content without changing React views.
- [x] Check normal rendering, disabled-JavaScript reading, and fallback links.

## Owner controls

- [x] Resume the paused Lovable Cloud backend.
- [x] Protect the existing confirmed owner's account with exclusive project/profile management permissions.
- [x] Add a private sign-in and management page for adding, editing, removing, and deactivating projects.
- [x] Add website photo upload and display using individually shared photos from private storage.
- [x] Add private anonymous visitor statistics, without claiming to identify unnamed visitors.
- [x] Verify project creation, editing, removal, deactivation, photo upload/display, visitor activity, sign-out, mobile fit, and anonymous access restrictions with the owner session.
- [ ] Complete password sign-in — the supplied password does not match the existing account; the owner must use Forgot password to choose a new private password. Email recovery completion remains unverified.