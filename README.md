# Retail Billing landing page

Marketing page for the POS in `retail_shop` (app) and `retail-sop` (backend). Plain HTML, CSS and
JavaScript: no install and no build.

- **View:** open `index.html` in a browser.
- **Before going live:** fill in `js/config.js` (WhatsApp, email, phone, sign-in address). Until a
  WhatsApp number or email is there, the demo form tells visitors that nothing was sent.
- **Logo:** `assets/logo`, as SVG and PNG. `logo-on-purple` is the one in the top bar.
- **Text:** `index.html`. **Colours:** top of `css/style.css`, copied from the app's `app_constant.dart`.
- **Sample bill:** items and GST rates are at the top of `js/main.js`.
- **Movement:** `js/motion.js`, using GSAP 3.15.1 from `js/vendor` (free under gsap.com/standard-license).
  It is off for visitors who ask their device to reduce motion.
- **Publish:** upload `index.html`, `css`, `js` and `assets`. Leave out `.claude`, which only holds
  the design skills: `ui-ux-pro-max` and the `gsap-*` set from github.com/greensock/gsap-skills.
