# DevStack — Build Your Ideal Development Stack

DevStack is a responsive development-stack builder made for the A-5 Dev Stack assignment. It loads a technology catalogue from JSON, lets visitors assemble a personal stack, and gives clear feedback for every change.

The interface uses one shared orange → pink → violet gradient for the brand, hero highlight, primary buttons, and toast progress bar.

## Preview

![DevStack desktop preview](./docs/preview-desktop.png)

<p align="center">
  <img src="./docs/preview-mobile.png" width="300" alt="DevStack mobile preview" />
</p>

## Built With

- **React 19** with JavaScript and JSX
- **Vite 8** for the development server and production build
- **React-Toastify** for add, duplicate, remove, and clear messages
- **Plain CSS** with responsive breakpoints, custom properties, and local fonts
- **JSON** as the source of the technology catalogue
- **Local SVG icons** so the cards do not depend on external image requests

## Main Features

1. **JSON technology catalogue** — Twelve technologies are fetched from `/public/data/technologies.json`. The grid shows three cards per row on desktop, two on tablets, and one on phones. Loading and retryable error states are included.
2. **Working stack panel** — Cards can be added to the “Your Stack” sidebar. Selected cards become disabled, duplicates are blocked with a warning toast, and items can be removed one at a time or cleared together.
3. **Responsive navigation** — The navbar stays sticky while scrolling. On smaller screens the links move into a hamburger menu that closes on Escape, on link selection, and when the viewport becomes wider.
4. **Shared brand theme** — The gradient is defined once as `--brand-gradient` in `src/styles/base.css`. Updating that one value changes every place the gradient is used.

## Getting Started

```bash
npm install
npm run dev
```

To check the production build:

```bash
npm run build
npm run preview
```

Open the local URL printed by Vite. The development server usually starts at `http://localhost:5173`.

## Project Structure

```text
A05/
├── public/
│   ├── data/technologies.json    # Catalogue used by the app
│   ├── icons/                    # Technology logo files
│   └── favicon.svg
├── src/
│   ├── assets/                   # Hero image and local font files
│   ├── components/
│   │   ├── Brand.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Icons.jsx
│   │   ├── Navbar.jsx
│   │   ├── StackPanel.jsx
│   │   ├── TechnologyCard.jsx
│   │   └── TechnologySection.jsx
│   ├── styles/
│   │   ├── base.css              # Tokens, reset, typography, shared controls
│   │   ├── components.css        # Page sections and components
│   │   ├── global.css            # Style entry point
│   │   └── responsive.css        # Breakpoints
│   ├── App.jsx                   # Catalogue request and stack state
│   └── main.jsx
├── index.html
└── vite.config.js
```


