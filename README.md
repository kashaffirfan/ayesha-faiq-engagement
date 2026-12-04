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

Guest notes are sent by the Vercel function in `api/note.js`, which emails each note to
ayeshasalman899@gmail.com and faiqahmed@gmail.com through a Gmail account.

One-time setup:

1. Pick a Gmail account to send from (any account works; the notes come *from* it).
2. Turn on 2-Step Verification for that account, then create an App Password at
   https://myaccount.google.com/apppasswords.
3. In Vercel → Project → Settings → Environment Variables, add:
   - `GMAIL_USER` = that Gmail address
   - `GMAIL_APP_PASSWORD` = the 16-character app password (no spaces)
4. Redeploy.

If sending ever fails, the page offers the guest a "send from your email app" link instead.
To test locally with the function, use `npx vercel dev` (with the same env vars in `.env.local`).

## Test locally

```
npx serve .
```
(or open index.html directly in a browser)
