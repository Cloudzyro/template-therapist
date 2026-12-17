# Fern Ashby Counselling: therapist website template

A calm, private website for a therapist or counsellor in private practice: approach, specialties, fees and insurance, FAQ and a first-session page with a booking link. Built with Astro as a fully static site.

![Screenshot](./screenshot.png)

[![Deploy to Cloudzyro](https://cloudzyro.com/deploy-button.svg)](https://console.cloudzyro.com/new?repo=https://github.com/Cloudzyro/template-therapist)

## What's included

- Home page with a quiet window painting, quick facts, an introduction, specialties, how sessions go and fees
- Approach page explaining each method (CBT, ACT, EFT, grief-informed work) in plain words
- Specialties page, plus who the practice isn't the right fit for
- Fees and insurance: session fees, reduced-fee spaces, private health insurers (a sample list) and a note on free NHS talking therapies
- FAQ with accessible expanding answers and FAQ structured data
- First session page with a booking link for a free consultation and a short contact form that asks people not to share health details
- A crisis note on every page (999, Samaritans on 116 123 and NHS 111)
- Open Graph tags, sitemap, robots.txt and favicon
- Responsive down to 360px, keyboard friendly, visible focus styles and reduced motion respected
- No tracking and no third-party scripts

## Run it locally

You need Node 22.23 or newer and pnpm.

```bash
pnpm install
pnpm dev       # http://localhost:4321
pnpm build     # static site in dist/
pnpm preview   # serve the build
```

## Make it yours

- **Content:** everything lives in `src/data/site.ts`: your name and credentials, professional body line, address and hours, the crisis note, home page text, approach, specialties, fees, insurance, FAQ and first-session steps.
- **Registration and insurers:** the membership number and insurer list in the demo are placeholders. Put in your own before publishing.
- **Booking:** set `bookingUrl` in `src/data/site.ts` to your consultation booking page (SimplePractice, TherapyNotes, Calendly or similar).
- **Contact form:** set `PUBLIC_FORM_ENDPOINT` to a form service address (Formspree, Basin, a Supabase function or similar). With no endpoint set, the form shows a short note and opens the visitor's email app addressed to your `email`. The form deliberately asks only for a name, a way to reach you and preferences; if you add more, use a form service that stores data securely under UK GDPR.
- **Site address:** set `SITE_URL` (for example `https://www.yourpractice.co.uk`) so the sitemap, canonical links and social previews use it.
- **Colours and fonts:** the variables at the top of `src/styles/global.css`. Fonts are EB Garamond and Work Sans, self-hosted through Fontsource.
- **Picture:** the window painting is an SVG in `src/components/Window.astro`. Replace it with a photo of your office using Astro's `<Image>` if you like.
- **Social preview image:** replace `public/og.png` (1200 x 630).

Copy `.env.example` to `.env` to set the variables locally. On Cloudzyro, add them in your site's environment settings.

## Deploy

Click the button above to make your own copy and put it online, or push your copy to GitHub and connect the repository in the Cloudzyro console. It builds with `pnpm build` and serves the static `dist/` folder.

## Stack

- [Astro](https://astro.build) 7, static output
- `@astrojs/sitemap`
- EB Garamond and Work Sans via Fontsource
- Plain CSS and a few lines of TypeScript for the form

## License

MIT, see [LICENSE](./LICENSE).
