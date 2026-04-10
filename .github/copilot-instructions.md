# Project Guidelines

## Code Style
- Use camelCase for JavaScript functions (e.g., `insertAtCursor`, `calculate`)
- Use kebab-case for CSS classes (e.g., `.calculator-body`, `.scientific-buttons`)
- HTML IDs should match functionality (e.g., `#display`, `#mode`)

## Architecture
- Single-page application with vanilla JavaScript
- Inline onclick handlers for buttons
- DOM manipulation for display and mode switching
- Function constructor for safe expression evaluation

## Build and Test
- No build step required; open `index.html` directly in browser
- No automated tests; use browser DevTools for debugging and manual testing

## Conventions
- Error handling: Try-catch with auto-clear after 1500ms
- Mode toggle: Dropdown switches between basic (4 operations) and scientific modes
- Math functions: Implement scientific operations like trigonometry, logarithms, factorials
- Responsive design: Container width adjusts from 340px (basic) to 600px (scientific)

See [README.md](README.md) for project overview and features.