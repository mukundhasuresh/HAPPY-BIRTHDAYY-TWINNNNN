# Twinn Birthday Website

This is a real, responsive React website made from the 9 original Canva-exported PNG pages.

The original 1920 × 1080 images are kept unchanged and displayed in order as one vertically scrolling website.

## Run locally

1. Install Node.js (LTS) if it is not already installed.
2. Open this folder in VS Code.
3. Open the terminal in this folder and run:

```bash
npm install
npm run dev
```

4. Open the local URL printed in the terminal (usually http://localhost:5173).

## Create a production build

```bash
npm run build
```

The deployable website is generated in the `dist` folder.

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. Import that repository into Vercel.
3. Vercel should detect Vite automatically.
4. Use `npm run build` as the build command and `dist` as the output directory.
5. Deploy.

No Canva presentation viewer is used. The page images are the original exports, so their design and quality are preserved.
