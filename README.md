# GymRank

Logga styrketräning, tävla mot vänner och klättra i rank (Brons → Mästare) per muskelgrupp.
React + Vite + Tailwind + lucide-react, Supabase för inloggning och data. Installerbar som PWA.

## Kom igång lokalt
```bash
npm install
npm run dev      # öppna adressen som visas
```
Utan Supabase-nycklar fungerar bara demo-läget.

## Koppla Supabase
1. Skapa projekt på supabase.com.
2. SQL Editor → New query → klistra in `supabase/schema.sql` → Run.
3. Project Settings → API: kopiera Project URL och anon/publishable key.
4. Klistra in dem överst i `src/App.jsx` (`SUPABASE_URL`, `SUPABASE_ANON_KEY`).
5. Authentication → URL Configuration: sätt Site URL till din Vercel-adress.
6. Authentication → Email Templates: lägg till `{{ .Token }}` i mallarna "Magic Link" och "Confirm signup" så att engångskoden syns i mejlet.

## Publicera på Vercel
Ladda upp mappen till ett GitHub-repo → vercel.com → Add New → Project → Import → Deploy (Vite känns igen automatiskt).

## Filer
- `src/App.jsx` – hela appen (en komponentfil)
- `supabase/schema.sql` – tabeller, RLS, trigger
- `public/manifest.webmanifest`, `public/sw.js`, ikoner – PWA
- `vercel.json` – ser till att service workern alltid uppdateras
