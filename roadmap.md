# Portfolio owner controls

## Selected security fixes

- [x] Revoke public access to hidden and removed portfolio photos while retaining owner previews; rotate old orphan files into private, unshared copies.
- [x] Enable leaked-password protection and restrict listing reads and image storage to their intended audiences.
- [x] Verify the six selected fixes with live access tests and owner upload/hide/reactivate/remove flows, and update only their finding statuses.

## Portfolio identity and discovery

- [x] Update visible identity, AI services, bio, and skills without changing the layout.
- [x] Generate matching metadata, structured information, static-reader content, crawler permissions, and active-project sitemap.
- [x] Keep future code/content edits synchronized automatically and document publication refreshes.
- [x] Verify desktop/mobile and no-JavaScript content and run the built-in discovery review.
- [x] Verify approved private profiles with public seller/chat names and clear the profile privacy alert.
- [x] Verify approved private photo storage with shared website photos and clear the photo privacy alert.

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