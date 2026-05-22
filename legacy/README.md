# Todo App

A small vanilla HTML/CSS/JS todo app with local signup/login and per-user lists.

## Project layout

```
TodoApp/
  index.html              # App shell (auth + todo regions)
  README.md
  legacy/                 # Previous single-file version (kept for reference)
  css/
    variables.css         # Design tokens
    base.css              # Layout, typography, shared UI
    auth.css              # Login / signup
    todos.css             # Todo list, filters, items
  js/
    main.js               # Application entry
    config/constants.js   # Storage keys
    auth/
      user-repository.js  # Registered users in localStorage
      session.js          # Current user session
      auth-ui.js          # Login, signup, logout UI
    todos/
      todo-repository.js  # Per-user todo persistence
      todo-controller.js  # Todo list behavior
```

## Run locally

Open `index.html` directly in your browser (double-click or drag into Chrome/Edge).

No build step or server is required.

## Auth

Local-only — no backend. Users and todos are stored in `localStorage`.
