# TAP ME w/love — Stellar

Branch feat/stellar-portal. Candy remains on feat/advent-scratch-v01.

- npm install
- npm run dev (http://localhost:4321/)
- npm run build:hosting, then upload dist contents to /ice-ball/. To preview that exact build use npm run preview -- --base /ice-ball/.
- NFC stable URL: https://thearchiveoftheuntamed.xyz/ice-ball/
- /archive/ index, /portal/ messages, /admin/ editor helper. GitHub authenticates writes to public/portal-messages.txt. Commit changes on feat/stellar-portal; portal reads that branch at runtime. Text is plain text, separated by a line consisting of three hyphens; each block starts with YYYY-MM-DD HH:mm (Rome local time). Do not publish private details.
- Data: src/data/fragments.json, only published items enter random/index. All media optional; add only with rights. The 24th item documents the constitutional referendum. Recheck all current data before public release.
- The original Candy lab, scratch data and legacy styles are removed from this branch. Studio/viewer retained for production.
