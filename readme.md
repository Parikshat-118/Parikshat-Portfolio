# Parikshat Singh’s portfolio

A terminal-inspired personal portfolio built with React and Vite. Browse projects, experience, skills, certificates, and résumé material through the sidebar, or open the command palette with **Ctrl+K** on Windows and **⌘K** on macOS.

## Run locally

From the repository root, use Node.js 22.12 or newer and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Try the command palette, switch themes, and open the Projects view. The mobile layout also provides navigation without keyboard shortcuts.

## Build a static copy

```sh
npm run build
npm run preview
```

The build runs TypeScript checks and writes the static site to `dist/`.

## Where to edit

- [App.jsx](src/App.jsx) manages navigation, themes, and keyboard shortcuts.
- [Views](src/components/views/) contains the content for individual sections.
- [CommandPalette.jsx](src/components/CommandPalette.jsx) implements command search.
- [Public assets](public/assets/) holds media used by the portfolio.
