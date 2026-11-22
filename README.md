# 7GATES: land and house brokerage site

brokerage/
  site/            <- the ONLY folder you deploy publicly (index.html + firebase-config.js)
  admin/           <- local only, never upload this
  firestore.rules  <- paste into Firebase Console > Firestore > Rules

## Setup
1. Firebase Console: create a project, add a Web app, copy its config into site/firebase-config.js.
2. Authentication > Sign-in method: enable Google and Email/Password.
3. Create a Firestore database. Edit firestore.rules (replace YOU@EXAMPLE.COM with your admin Google email) and publish it.
4. Authentication > Settings > Authorized domains: localhost is there by default; add your live domain later.

## Run the admin locally
From the brokerage/ folder:
    python -m http.server 8000
Public site preview: http://localhost:8000/site/
Admin dashboard:     http://localhost:8000/admin/
(Use python3 on Mac/Linux if needed. Stop with Ctrl+C.)

Social links: fill them in site/firebase-config.js (the `social` object).

Images: site/images/ holds placeholder illustrations (land-1..3, house-1..3). Replace them with your own photos using the same file names, or set an Image URL per listing in the admin.

Reviews: signed-in visitors submit reviews; they stay hidden until you click Approve in the admin Reviews tab. (Re-publish firestore.rules after updating.)
Theme: warm cream and dark-brown palette with a light/dark toggle (saved in the browser) on both the site and the admin.

## Deploying (GitHub + Vercel)
- The repo root must be this folder (the one containing site/, admin/ and vercel.json), not a parent folder.
- vercel.json tells Vercel to publish only site/, so the admin is never served. .gitignore also keeps admin/ out of GitHub; it stays on your computer.
- Alternative: in Vercel > Project Settings > General > Root Directory, set `site`.
- Firebase Console > Authentication > Settings > Authorized domains: add your Vercel domain (e.g. 7gates.vercel.app) or Google/email sign-in will fail on the live site.
