# Riddhi Upadhyay — Developer Portfolio

A responsive dark-theme React portfolio built with Vite.

## Run locally

1. Install Node.js (LTS recommended).
2. Extract this folder.
3. Open a terminal in the project folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL shown by Vite (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Personalize before publishing

- Replace the LinkedIn placeholder URL in `src/main.jsx` with your actual LinkedIn profile URL.
- The PDF Extractor card links to your live Streamlit demo.
- The GitHub profile link uses `https://github.com/riddhi258`.
- `public/Resume.pdf` is the resume download used by the hero button.

## Deploy

You can deploy the project to Vercel, Netlify, or any static hosting provider. For Vercel, import the project repository and use the default Vite settings:
- Build command: `npm run build`
- Output directory: `dist`
