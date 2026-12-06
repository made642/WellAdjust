# WellAdjust clinic website

A responsive clinic website built with Next.js, React, TypeScript, Tailwind CSS, Lucide icons, and Framer Motion. The design includes service filtering, theme selection, a testimonial carousel, FAQs, an appointment request modal, and a contact form.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build and deployment

`next.config.js` enables Next.js static export, so the production build writes a deployable site to `out/`. The included GitHub Actions workflow publishes that folder to GitHub Pages on pushes to `main`. It sets `NEXT_PUBLIC_BASE_PATH` to the repository name for project-page URLs. For a root/custom-domain Pages site, remove that environment value from `.github/workflows/deploy.yml` before deploying.

## Before launch

Replace the sample clinic address, phone number, social links, map location, and `hello@welladjust.com` email in the page/components with the clinic's real details. The contact and appointment forms validate in the browser and open a prefilled email draft; they do not submit to a server or store personal information. The map and treatment photography are remote placeholders and require an internet connection.