# Clear Liquid Glass Lab

Deployable Next.js app focused on recreating Apple-style clear Liquid Glass.

## Run locally

```bash
npm install
npm run dev
```

## Deploy to Vercel

- Install command: `npm install`
- Build command: `npm run build`
- Output directory: leave blank / default
- Framework preset: Next.js

## Replace background

Put your image in `public/`, then change this line in `app/globals.css`:

```css
--bg-url: url('/your-image.jpg');
```

The glass effect works best with a high-contrast colorful background.
