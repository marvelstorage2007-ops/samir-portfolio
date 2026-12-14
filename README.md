# Samir Kumar — Data Analyst Portfolio

A responsive, futuristic React + Vite + Tailwind CSS portfolio with a minimal animated preloader, dark/light mode, responsive navigation, project cards, resume preview and Formspree-ready contact form. Configured for Vercel.

## Run locally

1. Install Node.js (Vite currently requires a recent Node.js release; see https://vite.dev/guide/).
2. Open this folder in a terminal.
3. Install packages:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed in the terminal (usually http://localhost:5173).

## Update your information

Edit `src/data/portfolioData.js`. The page sections read their content from this file.

## Replace your photo and resume

- Replace `public/assets/profile.jpg` with your preferred profile photo. Keep the filename `profile.jpg`, or update `personal.photo` in `src/data/portfolioData.js`.
- Replace `public/assets/resume.pdf` with your latest resume. Keep the filename `resume.pdf`, or update `personal.resume` in `src/data/portfolioData.js`.
- The resume download and embedded preview both use that same path.

## Enable the contact form

1. Create a free form at https://formspree.io/.
2. Copy your Formspree endpoint (it looks like `https://formspree.io/f/xxxxxxxx`).
3. Copy `.env.example` to `.env`.
4. Replace the sample value with your actual endpoint:

   ```env
   VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/YOUR_FORM_ID
   ```

5. Restart the dev server. Never commit private API keys or secrets. The Formspree form endpoint is intended to be public client-side configuration.

Until the endpoint is configured, the form will clearly show a setup message and the email/phone links remain available.

## Deploy to Vercel

1. Push this project folder to a GitHub repository you own.
2. Sign in to https://vercel.com/ and choose **Add New → Project**.
3. Import the repository.
4. Keep the detected Vite settings: build command `npm run build`, output directory `dist`.
5. Add `VITE_FORMSPREE_ENDPOINT` under Project Settings → Environment Variables.
6. Deploy. Future pushes to the connected branch will trigger deployments.

## Build locally

```bash
npm run build
npm run preview
```

## Notes

- Certificate titles and issuers are based on the resume and supplied certificate link details.
- No additional GitHub projects have been added beyond the two repositories supplied.
- Project artwork is CSS-generated rather than fabricated screenshots.
