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

## Notes

- The Sign In and Sign Up controls are included because the navbar design requires them. This project has no account system; clicking either one shows a short informational toast.
- Technology logos come from [Simple Icons](https://simpleicons.org/) and are stored locally. The hero artwork came from the assignment resources.
- All visible copy is written for this project; there is no placeholder lorem ipsum.
- The repository has a series of meaningful commits covering the build, data, navigation, catalogue, stack behaviour, responsive styling, and documentation.

---

## React Questions

### 1. What is JSX, and why is it used in React?

JSX is a way of writing HTML-like markup inside JavaScript. React uses it because a component's layout is easier to read and change than a long chain of `React.createElement()` calls. The build tool turns JSX into normal JavaScript.

### 2. What is the difference between props and state?

Props are values that a parent sends into a child component. A child should treat them as read-only. State is data a component owns; when its setter is called, React renders that part of the page again.

### 3. What does the `useState` hook do, and where did you use it in this project?

`useState` gives a component a value to remember and a function to update it. In `App`, I used it for the technologies, request status, retry counter, and stack. In `Navbar`, it stores whether the mobile menu is open and which link is active.

### 4. What does the `useEffect` hook do, and why did you need it to load the JSON data?

`useEffect` runs work that happens after rendering, such as fetching data or adding event listeners. I used it to request `technologies.json` when the app starts and whenever the user clicks Try Again. The cleanup function aborts an unfinished request. The navbar also uses an effect to lock page scrolling and listen for Escape while its menu is open.

### 5. Why does every item in a `.map()` list need a unique `key` prop?

The key lets React match each element in the new list with the same item in the previous list. That helps React update the correct card when the list changes. Keys should be stable and unique, so I use each technology's `id`.

### 6. What is conditional rendering? Show one place you used it.

Conditional rendering means showing different content depending on a condition. In `StackPanel`, I check `isEmpty`; the empty message appears when nothing is selected, and the item list plus Remove All button appear when the stack has items. The catalogue uses the same idea for its loading, error, and ready views.

### 7. How do you pass data from a parent component to a child component, and how does a child send something back to the parent?

A parent passes data down with props. A child sends something back by calling a function it received as a prop. For example, `TechnologySection` gives each card an `onAdd` prop. When the card button is clicked, it calls `onAdd(technology)`, and `App` updates the stack.
