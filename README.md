# gabrielefontanot.github.io

Sito personale di Gabriele Fontanot, fatto con [Astro](https://astro.build) e pubblicato su GitHub Pages
dalla GitHub Action in `.github/workflows/deploy.yml` a ogni push su `main`.

```sh
npm install
npm run dev     # http://localhost:4321
npm run build   # crea dist/
```

## Dove cambiare le cose

| Cosa | Dove |
| --- | --- |
| Tutti i testi (EN e IT), link, news, ricerca, pubblicazioni, progetti, CV | `src/data.ts` |
| Colori (chiaro e scuro) | in cima a `src/styles/global.css` |
| CV in PDF | `public/cv-gabriele-fontanot.pdf` (percorso in `links.cv`) |
| Foto | `public/foto.jpg` (percorso in `photo`) |
| Anteprima social, icone | `public/og.png`, `public/favicon.svg`, `public/apple-touch-icon.png` |
| Verifica Google Search Console | codice del metodo "tag HTML" in `googleVerification` |

Le pagine sono `/` (inglese) e `/it/` (italiano).
