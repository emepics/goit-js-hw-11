# Image Search

## Overview

A client-side photo search built around the Pixabay API and JavaScript promises.

## Features

- Fetch a gallery for a search term and replace the previous results.
- Open images in a lightbox and display notifications for empty results.

## Tech Stack

HTML5, CSS3, JavaScript, Vite, Axios, Pixabay API, SimpleLightbox, iziToast

## Live Demo

[Open the live demo](https://emepics.github.io/goit-js-hw-11/)

## Getting Started

Clone the project and enter its directory.

```sh
git clone https://github.com/emepics/goit-js-hw-11.git
cd goit-js-hw-11
npm install
npm run dev
```

Use a current Node.js LTS release with npm. Open the local URL printed by Vite. Run `npm run build` to generate `dist/` and `npm run preview` to inspect the build.

### Project structure and deployment

- The Vite root is `src/`. Edit HTML entry pages there, with shared fragments in `src/partials/`, styles in `src/css/` and images in `src/img/`.
- The build script uses `--base=/goit-js-hw-11/`. Update this path if you publish a copy under another repository name.
- For a fresh copy of the GoIT template, use **Use this template** and create a new repository. Check the workflow under `.github/workflows/` and grant only the permissions needed to publish.
- Check deployment logs under **Actions** after a push to main. For branch-based Pages deployment, select the root of the gh-pages branch under **Settings → Pages**.

Search requires a working Pixabay API credential. Browser bundles are public. Keep private credentials on a server and never commit them.

## Author

[Roman Havryliuk](https://github.com/emepics) · [GitHub](https://github.com/emepics)
