# Toon Formatter: Logical Implementation Specification

This document details the underlying state management, formatting algorithms, and syntax highlighting logic that will power the Toon Formatter. 

The application logic strictly runs client-side within the browser using Vanilla JavaScript.

## 1. Application State Architecture

State is managed centrally to ensure UI components (like sidebar toggles) stay in perfect sync with the formatting engine.

```javascript
// Example minimal state tree
const APP_STATE = {
  config: {
    indentSize: 2,         // Number value (2, 4, 8)
    useTabs: false,        // Boolean
    singleQuotes: true,    // Boolean
    trailingCommas: 'none',// Enum: 'none', 'es5', 'all'
    bracketSpacing: true,  // Boolean
  },
  content: {
    rawInput: "",          // Raw unformatted user string
    formattedOutput: "",   // String resulting from formatting
  },
  ui: {
    theme: "dark",         // Enum: 'dark', 'light'
    activeTab: "editor"    // String: current active view
  }
};
```

## 2. The Formatting Engine (`js/formatter.js`)

The core formatter is a pure function module. It takes the `rawInput` and the current `config` from `APP_STATE`, parses it, and returns a formatted string. 

### 2.1 The Parsing Strategy
Since this is a custom built formatter, we need a robust parsing approach. Building an entire Abstract Syntax Tree (AST) parser from scratch in Vanilla JS is complex, so we will implement a fast, token-based finite state machine.

**Algorithm Flow:**
1.  **Tokenization (Lexing):** The engine reads the raw string character by character and groups them into meaningful tokens (e.g., `Keyword`, `StringLiteral`, `Number`, `Operator`, `Punctuation`).
2.  **Structural Analysis:** The engine evaluates {} and [] brackets to track indentation depth.
3.  **Transformation (Printing):** The engine re-assembles the tokens into a final string, applying the rules from `APP_STATE.config`:
    *   *Newline Insertion:* Before closing brackets (`}`), after statements (`;`).
    *   *Indentation Calculation:* `currentDepth * APP_STATE.config.indentSize`.
    *   *String Normalization:* Swapping `'` to `"` based on `singleQuotes: false`.

*Note: For a fully production-ready formatter (like Prettier), using an existing AST library is standard. For this specialized "Toon" engine, we will build a lightweight regex-based token scanner optimized for speed and the specific "Toon" language syntax rules.*

## 3. Real-Time Syntax Highlighting (`js/editor.js`)

To adhere to the `DESIGN.md` "Syntax Palette", we cannot use standard input elements for rich text. We must use the `<textarea>` + `<pre>` overlap pattern.

### 3.1 The Overlay Mechanism
1.  **The Hidden Layer:** A standard `<textarea>` sits on top. It is completely transparent (`color: transparent`, `caret-color: var(--on-surface)`). The user types here natively, giving us full mobile keyboard compatibility and standard undo/redo states.
2.  **The Visual Layer:** A `<pre><code>` block sits directly underneath the textarea. It has the exact same font, sizing, padding, and line-height.

### 3.2 Highlighting Logic (The Render Cycle)
Every time a `keyup` or `input` event fires on the `<textarea>`:
1. Grab `textarea.value`.
2. Pass the value into the Tokenizer (same one used by the formatter).
3. The Tokenizer returns an array of objects: `{ type: 'keyword', value: 'function' }`.
4. The renderer loops over the tokens, wrapping them in `<span>` tags with specific classes mapped to CSS variables.

**Example Rendering:**
```javascript
// Input: console.log("hello")
// Output rendered to <pre>:
`<span class="token-object">console</span><span class="token-punctuation">.</span><span class="token-method">log</span><span class="token-punctuation">(</span><span class="token-string">"hello"</span><span class="token-punctuation">)</span>`
```

**Token to CSS Mapping (from `DESIGN.md`):**
*   `.token-string` -> `color: var(--tertiary);` (`#ebffe7`)
*   `.token-number` -> `color: var(--secondary-fixed);` (`#b6d4ff`)
*   `.token-boolean` -> `color: var(--secondary-fixed);` (`#b6d4ff`)
*   `.token-key` -> `color: var(--primary-fixed);` (`#bc8cff`)
*   `.token-keyword` -> `color: var(--error-on-container);` (`#ffb2b9`)

### 3.3 Active Line Highlighting
To calculate the active line for the "surface_bright" background effect:
1. On `keyup` or `click`, measure `textarea.selectionStart` (cursor position).
2. Count the number of newline characters (`\n`) occurring *before* the `selectionStart` index.
3. This gives the 0-indexed current line number. The renderer wraps that entire line string in a `<div class="active-line">`.

## 4. UI Hydration and Event Binding (`js/app.js`)

This module boots the application and connects the UI to the logical engine.
*   **Initialization:** Reads any saved configurations from `localStorage` into `APP_STATE`.
*   **Binding Events:**
    *   Attaches `click` listeners to sidebar chips to mutate `APP_STATE.config`.
    *   Attaches the main `click` listener to the `.btn-primary` Format button, which triggers `APP_STATE.content.rawInput` to pass entirely through `formatter.js` and updates the `<textarea>` value with the result.
