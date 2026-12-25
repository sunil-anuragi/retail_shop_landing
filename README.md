# Retail Billing landing page

Marketing page for the POS in `retail_shop` (app) and `retail-sop` (backend). Built with Next.js
(App Router), React, TypeScript and GSAP.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

`npm run build` then `npm start` runs the production version. `npm run typecheck` checks types.

## Where things are

```
public/            logo files (SVG, PNG) and the product icon sprite
src/
  app/             layout (metadata, font), the page, globals.css, favicon
  components/
    layout/        Header, Footer
    sections/      one file per page section, plus BillDemo, OfflineDemo and DemoForm
    ui/            Logo, ProductIcon, Barcode, Reveal (scroll-in animation)
  config/site.ts   contact details and sign-in address
  data/            sample products, menu links, questions
  lib/             GST calculation, money format, GSAP setup
  styles/          one stylesheet per section; colours are at the top of base.css
```

## Notes

- **Before going live:** fill in `src/config/site.ts` (WhatsApp, email, phone, sign-in address). Until a
  WhatsApp number or email is there, the demo form tells visitors that nothing was sent.
- **Colours** are copied from the app's `app_constant.dart`, and **GST rounding** follows its `tax_engine.dart`.
- **Movement** is off for visitors who ask their device to reduce motion. GSAP is free under
  gsap.com/standard-license.
- `.claude` only holds the design skills: `ui-ux-pro-max` and the `gsap-*` set from
  github.com/greensock/gsap-skills.
