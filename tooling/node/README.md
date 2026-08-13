# Optional Node tooling

This directory is not required to use the Kicksaw Documenter skill.

Agents can generate branded HTML, SVG, ADR explorers, and HTML decks directly
from repository instructions and templates without Node or npm.

Use this optional package when the environment has Node 20+ and you need:

- schema-validated deterministic composition;
- editable PPTX export for Google Slides;
- automated browser, accessibility, and responsive checks;
- structural SVG/PPTX validation.

## Setup

```sh
cd tooling/node
npm install
```

## Commands

```sh
npm run schema
npm run compose -- ../../fixtures/acceptance.yaml --out ../../artifacts/acceptance
npm run validate -- ../../artifacts/acceptance
npm run test:browser
```

Run the full neutral acceptance fixture:

```sh
npm run acceptance
```

The first Playwright run may require:

```sh
npx playwright install chromium
```

Generated fixtures belong under `artifacts/`; they are not shipped references.

`npm audit` currently reports an upstream `image-size` denial-of-service
advisory through PptxGenJS. This tool passes only the repository's trusted PNG
logo to PptxGenJS and does not accept ICNS, HEIF, or JXL images. Do not extend
the optional exporter to process untrusted images until the upstream dependency
publishes a fixed release.

## Google Slides

The PPTX renderer uses native text, shapes, and connectors. Import the generated
`.pptx` into Google Slides and perform the smoke check in
`references/deck-system.md`. The tool does not require Google credentials and
does not write to Google Drive.
