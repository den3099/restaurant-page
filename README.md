# restaurant-page

## Introduction

A tabbed restaurant web application built with vanilla JavaScript, CSS, HTML, and Webpack as part of [The Odin Project](https://www.theodinproject.com/lessons/node-path-javascript-restaurant-page) **JavaScript** course (Full Stack JavaScript path).

This project comes right after the **ES6 Modules**, **npm**, and **Webpack** lessons in The Odin Project. The main goal is to move beyond single-file scripts and practice organizing a dynamic site into separate modules bundled through Webpack, keeping source files in `src/` and generated output in `dist/`.

## Features

- **Initial Welcome View:** Displays the restaurant landing message inside `#content` when the page first loads (`Welcome to` / `RESTAURANT PAGE`).
- **Tabbed Navigation:** Switches between **Home**, **Menu**, and **About** views using buttons in `<header><nav>` and event delegation in `index.js`, clearing and re-rendering `#content` without page reloads.
- **View-Specific Layouts:** Toggles state classes on `#content` (`.main`, `.home`, `.menu`, `.about`) to control alignment and layout per section.
- **Responsive Structure & Sticky Header:** Uses CSS Grid and Subgrid so `#content` stays centered with a minimum width matched to the navigation buttons, while keeping the tab-styled `<header>` pinned at the top during scrolling.
- **Bundled Image Assets:** Imports `hamburger.jpg` directly inside `home.js` so Webpack includes it in the build output via `asset/resource`.
- **Single-Column Menu List:** Renders menu items with item names and prices aligned on a single horizontal row.

## Project Structure

```text
.
├── src/
│   ├── img/
│   │   └── hamburger.jpg
│   ├── about.js
│   ├── home.js
│   ├── index.html
│   ├── index.js
│   ├── menu.js
│   └── styles.css
├── .gitignore
├── package.json
└── webpack.config.js
```

## Technologies & Tools

- **HTML5 & CSS3:** Semantic structure, Flexbox, CSS Grid & Subgrid, `position: sticky`, and `contain: inline-size`.
- **JavaScript (ES6 Modules):** Modular architecture (`home.js`, `menu.js`, `about.js`) and dynamic DOM manipulation.
- **npm & Webpack:** Development bundling (`mode: "development"`), `eval-source-map` source maps, `output.clean: true`, and `asset/resource` handling for images.
- **Git:** Feature-oriented workflow using Conventional Commits.

## Running Locally

1. Clone this repository and move into the project folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Webpack development server:
   ```bash
   npx webpack serve
   ```
4. Open `http://localhost:8080` in your browser.
5. To generate the bundled output in `dist/`:
   ```bash
   npx webpack
   ```

## Lessons Learned

- **Module-Based DOM Rendering:** Splitting each tab into its own module keeps `index.js` focused strictly on navigation logic and event delegation.
- **Webpack Asset Resolution:** Plain string paths inside JS (like `src="./img/hamburger.jpg"`) are not bundled automatically; assets need to be imported in ES modules so `asset/resource` processes and resolves them.
- **Advanced CSS Grid Alignment:** Combining `grid-template-columns: subgrid` on `<header>` with `contain: inline-size` on `#content` ties the container's minimum width dynamically to the exact width of the three nav buttons without letting long paragraphs expand the track.
- **Dev Server Process Management:** Learned the difference between stopping `webpack-dev-server` cleanly (`Ctrl + C`) versus suspending it in the background (`Ctrl + Z`), which leaves port `8080` occupied and unresponsive.

## Credits

- **Home page image (`hamburger.jpg`):** Photo by Pedro Furtado on [Pexels](https://www.pexels.com/es-es/foto/deliciosa-hamburguesa-gourmet-en-primer-plano-30500752/).