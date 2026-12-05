# DevStack — Build Your Ideal Development Stack

DevStack is a responsive development-stack builder built for the A-5 Dev Stack assignment. Browse a curated catalogue of modern technologies, compare them at a glance, and assemble a personal stack without creating an account.

The project uses a JSON-driven catalogue, a live stack selection, toast feedback, loading and error states, and a single orange-to-violet brand gradient that can re-theme the entire interface.

## Preview

![DevStack desktop preview](./docs/preview-desktop.png)

<p align="center">
  <img src="./docs/preview-mobile.png" width="300" alt="DevStack responsive mobile view" />
</p>

## Technology

- **React 19** with JavaScript and JSX
- **Vite 8** for development and production builds
- **React-Toastify** for add, duplicate, remove, and clear notifications
- **Custom CSS** with responsive layout, design tokens, and local font files
- **JSON** as the single source of truth for the technology catalogue
- **Local SVG technology icons** for reliable rendering without third-party requests

## Features

1. **JSON-powered catalogue** — Twelve technologies are fetched from `/public/data/technologies.json`, displayed in a responsive 3 / 2 / 1-column card grid, and protected by a real loading state and retryable error state.
2. **Interactive stack builder** — Add technologies to a dedicated “Your Stack” panel, prevent duplicates, disable already-selected cards, remove individual items, or clear the whole stack with one click. Every action gives a toast notification.
3. **Responsive, accessible design** — A sticky desktop navbar and a hamburger-style mobile navbar, semantic landmarks, keyboard-friendly controls, visible focus states, reduced-motion support, and layouts tested from 320 px to 1440 px.
4. **Single-source brand theme** — The orange → pink → violet gradient is declared once as `--brand-gradient` and reused by the logo, hero heading, primary buttons, and toast progress bars.

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the Vite development server
npm run dev

# 3. Create a production build
npm run build

# 4. Preview the production build locally
npm run preview
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Project Structure

```text
A05/
├── public/
│   ├── data/technologies.json    # Catalogue data loaded at runtime
│   ├── icons/                    # Locally hosted technology logos
│   └── favicon.svg
├── src/
│   ├── assets/                   # Hero artwork and local font files
│   ├── components/
│   │   ├── AuthDialog.jsx        # Sign in / sign up demo dialog
│   │   ├── Brand.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Icons.jsx
│   │   ├── Navbar.jsx
│   │   ├── StackPanel.jsx
│   │   ├── TechnologyCard.jsx
│   │   └── TechnologySection.jsx
│   ├── styles/
│   │   ├── base.css              # Tokens, typography, reset, shared utilities
│   │   ├── components.css        # Component and section styles
│   │   ├── global.css            # Style entry point
│   │   └── responsive.css        # Breakpoints and responsive adjustments
│   ├── App.jsx                   # Catalogue fetching and stack state
│   └── main.jsx
├── index.html
└── vite.config.js
```

## Notes

- This is a front-end build. Sign in and sign up open a polished demo dialog only; no account data is sent or stored.
- The technology logos are sourced from [Simple Icons](https://simpleicons.org/) and stored locally. The hero artwork was provided with the assignment assets.
- The interface uses meaningful technology-focused copy throughout — no placeholder lorem ipsum.
- The repository includes a sequence of meaningful Git commits covering setup, data, design, catalogue, stack interactions, footer, documentation, and final QA.

---

## React Questions

### 1. What is JSX, and why is it used in React?

JSX is a syntax extension that lets us write HTML-like markup inside JavaScript. React components use it because nested UI is easier to read and maintain than long chains of `React.createElement()` calls, while the compiler still turns it into regular JavaScript.

### 2. What is the difference between props and state?

Props are values passed into a component by its parent and are read-only for the child. State is data owned by a component; changing it with its setter tells React to render that component again.

### 3. What does the `useState` hook do, and where did you use it in this project?

`useState` gives a function component a piece of memory and a setter for updating it. In this project it stores the fetched technologies, loading and error states, the selected stack, the active navigation link, the mobile menu state, and the authentication dialog mode.

### 4. What does the `useEffect` hook do, and why did you need it to load the JSON data?

`useEffect` runs side effects after rendering, such as fetching data or subscribing to events. I used it to request `technologies.json` when the app mounts, update the loading state, and clean up the request with an `AbortController` if the component unmounts.

### 5. Why does every item in a `.map()` list need a unique `key` prop?

The key tells React which rendered item corresponds to which data record. Stable, unique keys let React update, remove, or reorder the correct elements efficiently and avoid state being attached to the wrong card.

### 6. What is conditional rendering? Show one place you used it.

Conditional rendering means showing different UI based on a condition. In `StackPanel`, I render the dashed “Your stack is empty.” panel when `stack.length === 0`; once items exist, that same area renders the selected stack items and the “Remove All” button instead.

### 7. How do you pass data from a parent component to a child component, and how does a child send something back to the parent?

A parent passes data down through props. A child sends information back by calling a callback function that the parent provided as a prop. For example, `TechnologySection` passes `onAdd` to each `TechnologyCard`; clicking the card’s button calls that function, and `App` updates the shared stack state.
