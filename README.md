# FamZone — Pub motion design (1080x1920)

Vidéo publicitaire animée, verticale, 16,5 s, 30 fps.

- `index.html` — animation autonome (HTML + CSS + JS, aucune dépendance). Ouvrir dans un navigateur : lecture en boucle automatique.
- `famzone.mp4` — rendu final 1080x1920, H.264, 16,5 s.

## Scènes
1. 0–4,2 s — Accroche : « Crée ton site. Génère tes revenus. » + logo FamZone
2. 4,2–9,2 s — Tutoriels pas à pas + Coach IA (progression 0 → 100 %)
3. 9,2–13,2 s — Monétisation : liaison Monetag & Google AdSense
4. 13,2–16,5 s — Appel à l'action : « Lance ton site avec FamZone »

## Re-rendre la vidéo
```bash
npm i puppeteer-core ffmpeg-static
node render.js          # écrit frames/f00000.png …
./node_modules/ffmpeg-static/ffmpeg -y -framerate 30 -i frames/f%05d.png \
  -c:v libx264 -preset veryfast -crf 21 -pix_fmt yuv420p -movflags +faststart famzone.mp4
```
