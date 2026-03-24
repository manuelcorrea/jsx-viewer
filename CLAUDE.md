# JSX Viewer — AI Assistant Guide

A minimal Vite + React app that lets you drop any `.jsx` file and preview it live in the browser. Uses `@babel/standalone` to compile JSX at runtime — no build step needed for the previewed component.

---

## Architecture

```
src/
  App.jsx              # Root — file state, recent history (localStorage)
  App.css              # All styles
  components/
    FilePicker.jsx     # Drop zone + recent file list
    Preview.jsx        # Babel compile + dynamic eval + render
    ErrorBoundary.jsx  # Catches render errors from previewed components
```

### How preview works
1. User drops a `.jsx` file → `FileReader` reads it as text
2. `@babel/standalone` compiles JSX → plain JS (CommonJS-style)
3. ES module imports stripped via regex; `export default` → `module.exports.default`
4. `new Function(...)` evaluates the code with React hooks injected as arguments
5. Returned component is rendered inside an `ErrorBoundary`

### Limitations
- Only works with components that import from `react` (no third-party deps)
- Must have `export default` on the component
- No CSS module support

---

## Dev Commands

```bash
npm run dev      # Start dev server (opens localhost:5173)
npm run build    # Production build
npm run preview  # Preview production build
```

## Adding Features

Common extension points:
- **Support styled-components / Tailwind**: inject those libraries alongside React in `Preview.jsx`
- **Side-by-side code view**: add a `<CodePanel>` component showing the raw source with syntax highlighting (`prism-react-renderer`)
- **Multiple components**: extend `App.jsx` to hold a list of open files with tabs
- **URL loading**: accept a `?file=<url>` query param to auto-load a remote JSX file
