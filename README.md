# cv-code

Hi, I'm Aurélien. This repo is my resume, written as code.

If you're here to read it, grab the PDF:

- [English](https://github.com/aurelien-leloup/cv-code/releases/latest/download/CV-Aurelien-Leloup-EN.pdf)
- [Français](https://github.com/aurelien-leloup/cv-code/releases/latest/download/CV-Aurelien-Leloup-FR.pdf)

You can also open it in your browser [here](https://cv.aurelienleloup.fr/) (English) or [here](https://cv.aurelienleloup.fr/fr/) (French).

## Why a resume in a repo?

Keeping a CV up to date in two languages is tedious. Here the content lives in plain JavaScript files, one per language, and a single HTML template and stylesheet handle the layout. Both versions always share the same design, and a change only has to be made once per language.

Every time I push to `main`, a GitHub Actions workflow renders the page in headless Chromium with Playwright, prints it to PDF, attaches the files to the latest release and publishes them to GitHub Pages. The download links above always point to the newest version.

## Feel free to borrow

If you like the idea, take a look around and adapt it for your own resume. The text is in `src/content/`, the layout in `src/template.html`, and the build scripts in `scripts/`.
