# DA Energy Solar Toolkit

Static site for the December 2, 2026 Chamber of Commerce presentation.

## Files

- `index.html` - calculator, checklist, AI verify prompt, workmanship gallery, quotation-request form.
- `assets/styles.css`, `assets/app.js`, `assets/da-energy-logo.svg`.
- `assets/images/` - real installation photos (slot names from the vault `Images/_NEEDED.md`). Missing images fall back to styled placeholders.

## Form

- The form posts to a FormSubmit endpoint (token `e9f83b7fcf9dd92b107753aa6ec8e226`) that forwards to `daenergyph@gmail.com`. Activated 2026-11-29.
- Important: mark `submissions@formsubmit.co` as "Not spam" in Gmail (and add a "Never send to spam" filter), otherwise submissions land in Spam.

## Deploy (GitHub Pages)

- Hosted at `https://daenergyph-svg.github.io/daenergy-solar-toolkit/`.
- Push the `main` branch; Pages builds from it automatically.

## Update the deck

Once the live URL is known, save the QR as `Presentation/qr-code.png` in the vault project, then re-run:

    NODE_PATH=<da-energy-event-deck>/node_modules node "…/Presentation/build-deck.js"
