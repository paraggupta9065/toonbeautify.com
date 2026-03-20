# Toon Formatter: UI Implementation Specification

This document details how to build the user interface for the Toon Formatter, based on the provided design mockups (`screen.png` and `screen copy.png`) and strictly adhering to the "Obsidian Terminal" aesthetic defined in `DESIGN.md`.

## 1. Overall Layout Architecture

The application will use a classic IDE-style layout, utilizing CSS Grid and Flexbox for responsive, robust structuring. 

### 1.1 CSS Grid Skeleton

The main `<body>` or root `<main>` wrapper will utilize a CSS Grid to divide the viewport into three primary distinct areas without using hard border lines (as per the "No-Line" rule).

```css
/* Layout Strategy */
.app-container {
  display: grid;
  grid-template-columns: 280px 1fr; /* Sidebar, Editor Main */
  grid-template-rows: 60px 1fr; /* Topbar, Main Content Area */
  grid-template-areas: 
    "sidebar topbar"
    "sidebar editor";
  height: 100vh;
  width: 100vw;
  overflow: hidden;
  background-color: var(--surface-dim); /* Base Level 0 */
}
```

### 1.2 Surface Hierarchy Mapping

Based on the mockups and `DESIGN.md`, we map the UI regions to specific spatial depths:

1.  **Sidebar (Left):** `surface-container-low` (`#0f141a`). This holds configuration toggles, formatting rules, and project files.
2.  **Topbar (Header):** `surface-container-low` or `surface-dim`. This holds primary actions like "Format Code", "Copy", and the theme toggle.
3.  **Editor (Main Center):** `surface-container-high` (`#1a2027`). This is the active working area where code is pasted and formatted.

*Crucial Implementation Detail:* The visual separation between the Sidebar and the Editor is achieved purely by the contrast between `#0f141a` and `#1a2027`. **Do not use `border-right` on the sidebar.**

## 2. Component Implementation Guide

### 2.1 The Code Editor Area

The central editor requires customized scrolling and active-line highlighting.

*   **HTML Structure:**
    ```html
    <section class="editor-pane surface-container-high">
       <div class="line-numbers surface-dim">
           <!-- Dynamically generated line numbers -->
       </div>
       <div class="code-input-area">
           <textarea id="raw-input" spellcheck="false" class="font-code"></textarea>
           <pre id="syntax-layer" class="font-code" aria-hidden="true"><code></code></pre>
       </div>
    </section>
    ```
*   **Styling Rules:** Ensure the `textarea` and `pre` tags perfectly overlap. The `textarea` handles typing, while the `pre` handles the syntax highlighting (using the `DESIGN.md` syntax palette).

### 2.2 Primary Action Buttons ("Format" / "Apply")

These represent the high-intent actions in the UI.

*   **CSS Class Implementation:**
    ```css
    .btn-primary {
      background: linear-gradient(135deg, var(--primary), var(--primary-dim));
      color: var(--on-primary);
      border-radius: var(--radius-md); /* 0.375rem */
      padding: 0.5rem 1rem;
      font-family: var(--font-ui);
      font-size: 0.875rem; /* Body-MD */
      font-weight: 500;
      border: none;
      cursor: pointer;
      transition: box-shadow 0.2s ease, transform 0.1s;
    }
    
    .btn-primary:active {
      transform: scale(0.98);
    }
    ```

### 2.3 Configuration Toggles & Chips

In the sidebar, formatting options (e.g., "Indent: 2 spaces", "Single Quotes") should be represented as Chips.

*   **CSS Class Implementation:**
    ```css
    .config-chip {
      background-color: var(--surface-container-highest);
      border-radius: var(--radius-full); /* 9999px for pill shape */
      padding: 0.25rem 0.75rem;
      font-family: var(--font-ui);
      font-size: 0.6875rem; /* Label-SM */
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--on-surface);
      cursor: pointer;
    }
    .config-chip.active {
       background-color: var(--surface-bright); /* Hover/Active lift */
    }
    ```

## 3. Step-by-Step Build Plan

To execute this, we will follow these exact steps:

1.  **Setup CSS Variables:** Create `css/tokens.css` translating every color, font, and radius from `DESIGN.md` into standard CSS Custom Properties.
2.  **HTML Scaffolding:** Create `index.html` mapping out the `.app-container`, left sidebar, top header, and main editor grid areas.
3.  **Apply Surfaces:** Inject the `surface-*` utility classes to the layout sections to establish the depth hierarchy. Ensure no borders are present.
4.  **Component Styling:** Build the `.btn-primary` and `.config-chip` classes in `css/components.css`.
5.  **Editor Integration:** Set up the overlapping `textarea` and `pre` structure explicitly styled with the `JetBrains Mono` font setup.
6.  **JavaScript Initialization:** Create `js/app.js` to handle button clicks (e.g., clicking the "Format" button grabbing the textarea value).

This specification guarantees the final build precisely matches the intended "Obsidian Terminal" design aesthetic.
