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
        └── manKiLagan.mp3     ← invitation background music
```

## Deploy on Vercel

1. The invitation music is already in `assets/music/manKiLagan.mp3`.
2. Push this folder to a GitHub repo (or drag the folder into vercel.com/new).
3. Framework preset: **Other**. Build command: none. Output directory: `./` (root).
4. Deploy. Done.

## Guest notes

Guest notes are submitted through FormSubmit to Ayesha, with Faiq copied. On the first submission, FormSubmit may ask the recipients to confirm the email address before delivering notes.

## Test locally

```
npx serve .
```
(or open index.html directly in a browser)
