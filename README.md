# cv-code

Hi, I'm Aurélien. This repo is my resume, written as code.

If you just want to read it, it's online as a PDF in [English](https://cv.aleloup.dev/) and [French](https://cv.aleloup.dev/fr/).

## Why a resume in a repo?

Keeping a CV up to date in two languages is tedious. Here, each language has its own JavaScript file for the text, and both share one HTML template and stylesheet. When I change the layout, I change it once and the two versions stay identical.

When I push to `main`, a GitHub Actions workflow opens the pages in headless Chromium with Playwright, prints them to PDF and publishes them to [cv.aleloup.dev](https://cv.aleloup.dev/) with GitHub Pages.

## Feel free to borrow

If you like the idea, adapt it for your own resume. The text is in `src/content/`, the layout in `src/template.html` and `src/styles/cv.css`, and the build scripts in `scripts/`.

To build it locally:

```sh
npm install
npm run export
```

The PDFs end up in `export/`.
