# Viamarie Tech Ltd Website

Premium, high-converting solar energy website for Viamarie Tech Ltd, Tetlow Road, Owerri 460281, Imo State, Nigeria.

Phone: 0803 668 6409
WhatsApp: 2348036686409

Built with React, Vite, Tailwind CSS 3.4 and Lucide React icons. The primary conversion action is requesting a quotation through WhatsApp. The enquiry form validates the visitor details, then opens WhatsApp with the enquiry prefilled. There is no backend.

## 1. Install dependencies

```bash
npm install
```

## 2. Run locally

```bash
npm run dev
```

Then open the local address Vite prints in your terminal.

## 3. Build for production

```bash
npm run build
```

The production files are created in the `dist` folder.

To preview the production build locally:

```bash
npm run preview
```

## 4. Deploy to Vercel

Option A, GitHub:

1. Push this project to a GitHub repository.
2. In Vercel, choose Add New Project and import the repository.
3. Framework preset: Vite.
4. Build command: `npm run build`
5. Output directory: `dist`
6. Deploy.

Option B, Vercel CLI:

```bash
npm install
npm run build
npx vercel --prod
```

No environment variables are required.

## 5. Update the website later

- Business phone, WhatsApp number, address, map link and images: `src/data/site.js`
- Page title, meta description, Open Graph data and local business structured data: `index.html`
- Colours and fonts: `tailwind.config.js`
- Hero: `src/components/Hero.jsx`
- About and trust section: `src/components/TrustAndAbout.jsx`
- Services: `src/components/Services.jsx`
- Why choose us and gallery: `src/components/WhyAndGallery.jsx`
- Process and FAQs: `src/components/ProcessAndFaq.jsx`
- Contact details and enquiry form: `src/components/Contact.jsx`
- Footer: `src/components/Footer.jsx`

## Important content note

The gallery images are illustrative stock images. They are labelled as illustrative on the website and must not be presented as completed Viamarie Tech Ltd projects. Replace the image URLs in `src/data/site.js` with genuine company project photographs when they are available, and update the gallery wording in `src/components/WhyAndGallery.jsx` at the same time.

No customer reviews, ratings, certifications, statistics or opening hours have been invented on this website. Add those only when the business owner supplies verified information.
