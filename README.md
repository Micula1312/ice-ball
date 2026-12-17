# TAP ME w/love — ICE BALL 2026

A small NFC souvenir from 2026 by Micol Gelsi. Edition of 20 + 1 for IUNO.

## Production branch
`feat/stellar-portal` — Astro, TypeScript, CSS and Canvas. No 3D runtime.
The profile studio and 3MF viewer are preserved on `archive/studio-3d`.
The original Candy/Advent prototype remains on `feat/advent-scratch-v01`.

## Local development

```bash
npm ci
npm run dev
```

Local admin and portal messages are browser-only tests. View the publication
build with `npm run build:hosting` and `npm run preview -- --base /ice-ball/`.

## Production on Hostinger

```bash
npm ci
npm run build:hosting
```

Upload **the contents of `dist/`**, not the folder itself, to
`public_html/ice-ball/`. Keep the site's WordPress installation in
`public_html/wp/` intact. Include `portal-api.php` and the fallback
`portal-messages.txt`. After a successful upload, the obsolete
`ice-ball/studio/` and `ice-ball/viewer/` folders may be removed from
the hosting file manager.

- NFC entry (permanent): https://thearchiveoftheuntamed.xyz/ice-ball/
- The former /ice-ball/archive/ URL redirects to the portal; no public index is exposed.
- Each NFC entry or page reload chooses a different random fragment from the one last viewed. Only the bottom “Touch to explode” button selects another fragment without reloading; there is no index, header random navigation or copy-link button. Legacy direct fragment links are accepted once, then the id is removed from the URL.
- Public portal: /ice-ball/portal/
- Author interface: /ice-ball/admin/
- Legacy /ice-ball/p/01/ through /ice-ball/p/20/ redirect to the NFC entry.

Live publishing uses the existing WordPress administrator login and a
session-bound nonce. The API loads `../wp/wp-load.php` and stores messages
in the WordPress option `ice_ball_portal_messages_v1`; rebuilding the static
site does not erase the database. GitHub Pages is a static preview only and
cannot execute PHP.

## Pre-publication checks

- Confirm the NFC URL, loader, one-fragment selection, source links and portal.
- Verify `/ice-ball/portal-api.php?action=messages` returns JSON with
  `success: true` and a messages array.
- In a private browser confirm admin requests login. Publish a test message
  as a WordPress administrator and check it from a separate browser.
- If the live API is unavailable the portal identifies the saved-message
  fallback. Never enter private details into public messages.
- Edit published fragments in `src/data/fragments.json` and the map dataset
  in `src/data/evictions.json`. Check facts and sources before release.
- Keep generated `dist/`, local `node_modules/`, cache and credentials
  out of version control. The lockfile pins reproducible dependencies; it
  is not uploaded to the host.
