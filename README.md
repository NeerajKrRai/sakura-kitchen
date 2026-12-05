# Sakura Kitchen ASMR 🌸

Part of **[Neeksha's Apps](https://apps.neeksha.com/)** — a kawaii make-believe ASMR kitchen for kids. Cook pretend treats, play cosy appliance sounds (generated with the Web Audio API), feed Yuki-chan, earn Merits, and decorate your room.

- **Live:** https://apps.neeksha.com/sakura-kitchen/
- Zero backend, **no network, no tracking**. Runs entirely in the browser.
- Self-hosted fonts (Send Flowers + Nunito), a network-first service worker, installable PWA.

Built by Neeksha with Claude.

## Layout
- `www/` is the whole app (Capacitor-style `webDir`): `index.html` (single-file app), `manifest.json`, `sw.js`, `fonts/`, `icons/`.
- Deployed from the **`gh-pages`** branch (contents of `www/` + a `.nojekyll`). Refresh it with `git commit-tree HEAD:www` + force-push. No `CNAME` in this repo — the domain lives on the hub (`NeerajKrRai.github.io`).
