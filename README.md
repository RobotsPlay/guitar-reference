# Guitar Reference

A reference for guitar chords and scales, the notes in them, and how they relate to keys.

## Running it

Needs Node 24, and Chrome for the browser tests.

- `npm install`, then `npm run dev`
- `npm run check`: types, lint, formatting, and theory and chart tests
- `npm run test:browser`: the built site at phone and laptop sizes

Netlify runs the type check, theory tests and chart tests before every build, so a wrong note stops a deploy.

## Held-back packages

- **TypeScript 6** and **ESLint 9**, not the newest versions: the lint plugins that come with Next.js don't support newer ones yet.

## Credits

Chord shapes are adapted from [chords-db](https://github.com/tombatossals/chords-db), used under its [MIT licence](public/third-party-notices.txt).
