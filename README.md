# Turner & Townsend — private homepage demo (V4)

A Next.js App Router, TypeScript and Tailwind CSS project, reconstructed from the two supplied desktop reference screenshots and the publicly visible homepage. The page is real React/HTML/CSS, not a screenshot.

## Start

Requires Node.js 20.9+.

```bash
npm ci
npm run dev
```

Open http://localhost:3000. For production checks, run `npm run lint`, `npm run build`, and `npm start`.

## Change branding and copy

- `src/data/homepage.ts`: brand name, logo paths, hero words, introductory paragraph, CTA labels, all statistics, article text, image paths and destinations.
- `src/components/Hero.tsx`: real hero heading, video background, description, button and cards.
- `src/components/Header.tsx`: fixed header, scroll state, dropdown navigation, menu and demo search.
- `src/components/KeyFacts.tsx`, `EditorialGrid.tsx`, `Footer.tsx`: lower sections.
- `src/app/globals.css`: shared fonts, colors, dimensions, layout and media queries.
- `public/media`: actual official logo SVGs, article photographs and the Vimeo poster. No screenshot or browser chrome is used.
- `public/fonts`: Publico and Inter used in the reference.

## The hero video

The original website embeds Vimeo video #1021756363. This demo uses the same player URL and reveals the embedded background after playback starts. The original official poster remains visible if the browser blocks autoplay or the Vimeo host disallows playback on localhost. The poster shows a different frame than the user's screenshot because the original background is a moving film.

To make a completely offline demo once your team sends the approved video, save it as `public/media/hero.mp4` and change `hero.localVideo` to `"/media/hero.mp4"` in `src/data/homepage.ts`. The component then uses native HTML video instead of the iframe. The remote Vimeo stream was not downloaded or bypassed.

The text starts at "We solve together." and rotates the middle word. Set `hero.words` to only one element to disable rotation.

## Demo limitations

The homepage alone is implemented; destination links open the real public content pages. Search is a local index of the demo's navigation and stories. The bottom-left settings button toggles demo playback/animation, not the original site's consent system. The below-the-fold card layout and menu panels are reconstructed rather than copied from the website's implementation. Confirm usage rights for official media and licensed typefaces before sharing the demo outside the approved audience. No tracking, forms that submit personal information, or company backend is implemented.

The page has noindex/nofollow metadata for private demo use; it does not constitute authentication or access control.
