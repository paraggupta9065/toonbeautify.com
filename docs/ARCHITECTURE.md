# Toon Formatter: Technical Architecture

This document outlines the technical architecture and implementation strategy for the Toon Formatter web application, adhering to the "Obsidian Terminal" design system. The project will be built using vanilla HTML, CSS, and JavaScript to maintain high performance and explicit control over the DOM and styling.

## 1. High-Level Architecture

The application will follow a classic front-end modular architecture:
*   **HTML:** Semantic markup providing the structural skeleton.
*   **CSS:** A utility-light, token-heavy custom CSS architecture utilizing CSS Custom Properties (variables) to enforce the `DESIGN.md` monolithic syntax.
*   **JavaScript:** Vanilla JS modules (ES6) for state management, DOM manipulation, formatting logic, and event handling.

## 2. File Structure

```text
/Users/parag/Downloads/toonbeautify.com/
├── index.html          # Main HTML entry point
├── assets/             # Static assets (fonts, icons, images)
├── css/
│   ├── normalize.css   # CSS reset
│   ├── tokens.css      # CSS variables for colors, typography, spacing (from DESIGN.md)
│   ├── base.css        # Global styles and typography rules
│   ├── layout.css      # Grid, flexbox, and surface hierarchy rules
│   └── components.css  # Buttons, chips, inputs, code editor
└── js/
    ├── app.js          # Main initialization and event binding
    ├── formatter.js    # Core formatting and parsing logic
    ├── editor.js       # Editor interactions (highlighting, scrolling, input)
    └── ui.js           # UI-specific state toggles (sidebars, toolbars)
```

## 3. Implementation Details

### 3.1 CSS Strategy (The Token System)

CSS capabilities will be heavily reliant on CSS Custom Properties to adhere strictly to the `DESIGN.md` guidelines.

**Example `css/tokens.css`:**
```css
:root {
  /* Colors - Core Neutral */
  --bg-core: #0a0e14;
  --surface-dim: #0a0e14;           /* Level 0 */
  --surface-container-low: #0f141a;   /* Workspace/Sidebar */
  --surface-container: #141920;       /* Level 1 */
  --surface-container-high: #1a2027;  /* Level 2 */
  --surface-container-highest: #20262f; /* Level 3 / Context Menus */
  --surface-bright: rgba(38, 44, 54, 0.3);

  /* Colors - Accents */
  --primary: #c49aff;
  --primary-dim: #b687f9;
  --secondary: #58a6ff;
  --on-primary: #ffffff;
  --on-surface: #f1f3fc;
  --on-surface-variant: #8b949e;
  --outline-variant: rgba(68, 72, 79, 0.2);
  --error-on-container: #ffb2b9;

  /* Typography */
  --font-display: 'Space Grotesk', sans-serif;
  --font-ui: 'Inter', sans-serif;
  --font-code: 'JetBrains Mono', monospace;

  /* Radii */
  --radius-md: 0.375rem;
  --radius-xl: 0.75rem;
  --radius-full: 9999px;

  /* Shadows */
  --shadow-ambient: 0px 12px 32px rgba(32, 38, 47, 0.4);
}
```

*   **No-Line Rule Enforcement:** Layout containers will rely on `--surface-*` variables rather than `border` properties. Ghost borders use `1px solid var(--outline-variant)`.
*   **Typography:** We will map Google Fonts for `Space Grotesk`, `Inter`, and `JetBrains Mono`.

### 3.2 HTML Structure (Surface Nesting)

The HTML will structurally mirror the surface hierarchy. Avoid wrapping elements in unnecessary standard `div` elements; use semantic tags (`main`, `aside`, `section`, `header`) with specific class names that dictate their surface level.

```html
<body class="surface-dim theme-dark">
  <aside class="sidebar surface-container-low">
    <!-- Config panels, controls -->
  </aside>

  <main class="workspace">
    <div class="editor surface-container-high">
      <textarea id="code-input" class="code-font" spellcheck="false"></textarea>
      <!-- Syntax highlighting overlay goes here -->
    </div>
  </main>
</body>
```

### 3.3 JavaScript Architecture

The application will use ES Modules to separate concerns.

*   **`formatter.js`:** Pure functions only. Takes raw text string as input, applies formatting rules based on selected config, and returns the formatted string. No DOM manipulation here.
*   **`editor.js`:** Manages the syncing between the hidden `<textarea>` (where the user types) and a fake visual overlay `<pre><code>` that handles the syntax highlighting. This is critical to maintain the custom color palette strictly defined for strings, numbers, etc., in `DESIGN.md`.
*   **`ui.js`:** Handles responsive design behaviors (e.g., the mobile-first bottom sheets, glassmorphism overlays, and toggle states for settings panels).

## 4. Specific Component implementations

*   **Primary Buttons:**
    *   `background: linear-gradient(135deg, var(--primary), var(--primary-dim));`
    *   `border-radius: var(--radius-md);`
    *   `color: var(--on-primary);`
*   **Active Editor Line:** Calculated in `editor.js` by finding the cursor offset, wrapping that specific line in a `<span>`, and applying `background-color: var(--surface-bright);`.
*   **Floating Elements (Mobile toolbars):**
    *   Use `.glass-panel` class with `background: rgba(32, 38, 47, 0.7); backdrop-filter: blur(12px);`.

## 5. Build and Execution

For the initial phases, no build tool (like Webpack or Vite) is strictly required given vanilla ES modules are supported in modern browsers. 
However, for local development, a simple static server (e.g., `npx serve .` or the VS Code Live Server extension) will be used to test ES module imports cleanly.
