# Ayesha & Faiq — Engagement Invitation

A static site (plain HTML/CSS/JS). No build step needed.

## Folder structure

```
ayesha-faiq-engagement/
├── index.html              ← the page
├── css/
│   └── style.css           ← all styles
├── js/
│   └── main.js             ← envelope, scratch card, countdown, cards, music, note
└── assets/
    ├── images/
    │   ├── logo.webp       ← Urdu monogram (wax seal, hero, footer, favicon)
    │   ├── bism.webp       ← gold Bismillah
    │   ├── lily1.webp
    │   ├── lily2.webp
    │   └── lily3.webp
    └── music/
        └── man-ki-lagan.mp3   ← add this yourself
```

## Deploy on Vercel

1. Add `man-ki-lagan.mp3` to `assets/music/`.
2. Push this folder to a GitHub repo (or drag the folder into vercel.com/new).
3. Framework preset: **Other**. Build command: none. Output directory: `./` (root).
4. Deploy. Done.

## Test locally

```
npx serve .
```
(or open index.html directly in a browser)
