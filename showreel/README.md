# CLAUDE – Motion-Design-Showreel

30 s, 1920×1080, 60 fps (1800 Bilder), nahtlos loopbar.

- `CLAUDE_Showreel.mp4` – das fertige Video
- `reel.html` – die Animation als Canvas-Seite; `window.renderFrame(t)` zeichnet den Zeitpunkt `t` (Sekunden)
- `render.js` – rendert Bilder mit Playwright/Chromium
- `fonts/` – Geist (SIL Open Font License, siehe `Geist-LICENSE.txt`)

## Neu rendern

```bash
npm install playwright
node render.js frames 60 0 30 4          # 1800 PNGs nach frames/
ffmpeg -framerate 60 -i frames/f_%05d.png -c:v libx264 -crf 16 -pix_fmt yuv420p CLAUDE_Showreel.mp4
```

Einzelbilder zum Prüfen: `node render.js stills stills 0,7.5,15`
