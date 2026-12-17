# TAP ME w/love — Stellar

Branch feat/stellar-portal. Candy remains on feat/advent-scratch-v01.

- npm install
- npm run dev (http://localhost:4321/): localhost portal and admin use browser-only test messages.
- npm run build:hosting, then upload the contents of dist to /ice-ball/ on the existing WordPress host. Include portal-api.php. To preview that exact build use npm run preview -- --base /ice-ball/. Localhost preview also uses test messages.
- NFC stable URL: https://thearchiveoftheuntamed.xyz/ice-ball/
- Public index: /ice-ball/archive/
- Public portal: /ice-ball/portal/
- Author interface: /ice-ball/admin/
- Production publishing uses WordPress's existing login, administrator capability and a session-bound nonce. The API expects WordPress at ../wp/wp-load.php relative to ice-ball and stores public messages in the WordPress option ice_ball_portal_messages_v1. No separate database or credentials are required. The source PHP must execute on the host. A static GitHub Pages deployment cannot publish live messages.
- After uploading, verify /ice-ball/portal-api.php?action=messages returns JSON with success:true and a messages array. In a private browser confirm admin requests login; then log in as administrator and publish a test message, checking it from a separate browser. Do not enter private details in public messages.
- If the live API is unavailable, the public portal explicitly displays the saved-message fallback; the production admin never claims to publish successfully without API confirmation.
- Data: src/data/fragments.json, only published items enter random/index. All media optional; add only with rights. Recheck all current data before public release.
- The original Candy lab, scratch data and legacy styles are removed from this branch. Studio/viewer retained for production.
