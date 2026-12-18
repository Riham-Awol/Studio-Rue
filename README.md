# Studio Rue — Website design showroom

A responsive, static website showcasing original, customizable website demos across professional and small-business industries. No build system or backend required.

## Run locally

```bash
python -m http.server 8000 --directory dist
```

Visit http://localhost:8000. All demos are accessed through `demo.html?id=<profession>-<style>`, with shareable URLs and a mobile preview. Standalone demo pages are available at `sample.html?id=<profession>-<style>`.

## Customizing the showroom

- Edit `dist/assets/catalog.js` to add professions, role-specific services and headlines, styles, prices, and your business contact details.
- Fill in `STUDIO.contact.email`, `STUDIO.contact.whatsapp` (international digits without +), or `STUDIO.contact.url` with your real business contact information. Until configured, the project inquiry form prepares a **copyable/downloadable brief**; it does not submit messages.
- Change the studio name and pricing in `dist/index.html`.
- Demos contain clearly labeled example content and AI-generated illustrative imagery. Replace images and samples with each client's own approved material. The demo inquiry forms are simulations, not live bookings.
- Each profession has four layouts: Editorial, Signature (minimal), Statement (bold) and Noir. Shared source makes it easy to extend the collection.
- Suggested starting prices and packages can be adjusted before launch.

## GitHub Pages deployment

Create a new repository, then push this source to it. The static files are in `dist/`. A GitHub Actions workflow publishes the folder once the repository is configured for Pages using GitHub Actions. Alternatively upload the contents of dist to any static host.

## Verification

Run `node tests/catalog.test.cjs` to validate the catalogue and all routes/assets. Use the demo controls to preview on desktop/mobile, test saved designs and search, and prepare a sample inquiry before launch.
