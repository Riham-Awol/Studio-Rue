# Studio Rue — Website design showroom

A responsive, static website showcasing original, customizable website demos across professional and small-business industries. No build system or backend required.

## Run locally

```bash
node scripts/build-pages.cjs
python -m http.server 8000 --directory dist
```

Visit http://localhost:8000. All designs have clean static routes: `designs/<profession>-<style>/` for the desktop/iPhone preview and `websites/<profession>-<style>/` for the standalone website. The iPhone simulator always renders each demo at a 393 × 852 CSS-pixel screen size; its entire frame scales uniformly to fit smaller browser windows, so the mobile layout is never shortened or squeezed. Catalogue covers render the same live header and first-screen HTML in a fixed 1280 × 800 desktop viewport, scaled proportionally as a non-interactive thumbnail. The older query-string links still work. Browse `designs/`, `industries/`, individual industries and `professions/<profession>/`.

## Customizing the showroom

- Edit `dist/assets/catalog.js` to add professions, role-specific services and headlines, styles, prices, and your business contact details.
- Fill in `STUDIO.contact.email`, `STUDIO.contact.whatsapp` (international digits without +), or `STUDIO.contact.url` with your real business contact information. Until configured, the project inquiry form prepares a **copyable/downloadable brief**; it does not submit messages.
- Change the studio name and pricing in `dist/index.html`.
- Demos contain clearly labeled example content and AI-generated illustrative imagery. Replace images and samples with each client's own approved material. The demo inquiry forms are simulations, not live bookings.
- Each of the 90 professions has fifteen layouts: Editorial, Signature, Statement, Noir, Gallery, Monogram, Pop, Grid, Horizon, Blueprint, Split, Spotlight, Journal, Pulse, and Index. They use distinct hero compositions, section arrangements, palettes, responsive headers and footers. The hero adjusts to the measured height of each navigation treatment, including the iPhone safe area. Shared source makes it easy to extend the collection (1,350 designs).
- Suggested starting prices and packages can be adjusted before launch.

## GitHub Pages deployment

Create a new repository, then push this source to it. The static files are in `dist/`. The GitHub Actions workflow runs the static route generator and validation before publishing the folder, once the repository is configured for Pages using GitHub Actions. Alternatively upload the contents of dist to any static host.

## Verification

Run `node scripts/build-pages.cjs`, then `node tests/catalog.test.cjs` to validate the catalogue and all routes/assets. Use the demo controls to preview on desktop/mobile, test saved designs and search, and prepare a sample inquiry before launch.

## Client customization & self-hosting

Every demo includes a **Customize** action. Select English or Amharic in the showroom or preview toolbar. The language-specific editor lets visitors edit the brand name, website title, headings, paragraphs, calls to action, navigation, footer, field labels and placeholders, link destinations, and each photo independently (PNG/JPG/WebP/GIF up to 5 MB). Drafts are saved in the visitor's browser using IndexedDB, separately per design and language; they are not shared or synced and can be reset. The original showroom remains unchanged.

**Download website** produces a ZIP with a self-contained `index.html` (including CSS, media, and interactions), `vercel.json`, and hosting instructions. Clients can deploy independently to Vercel by downloading/extracting the ZIP and opening the Vercel new project page. They can choose a project folder if offered or upload the extracted files to their own GitHub repository and import it. No build is required. No hosting credentials are collected. The exported website contains the selected language and edited content, not both language versions. Contact forms use mailto links to open a visitor's mail application with an inquiry draft, if the client configures an email; no server-side inbox or booking system is included.
