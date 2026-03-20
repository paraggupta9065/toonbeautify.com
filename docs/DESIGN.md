# Design System Specification: The Monolithic Syntax

## 1. Overview & Creative North Star
**Creative North Star: "The Obsidian Terminal"**
This design system moves away from the cluttered, "utility-first" look of traditional developer tools. Instead, it adopts a high-end editorial aesthetic that treats code as art. By leveraging intentional asymmetry, expansive negative space, and a depth-first layering strategy, we transform a functional formatter into a premium workspace. The goal is to provide a "flow state" environment where the UI recedes, leaving only the essential logic in focus.

The system breaks the "standard grid" by using overlapping surfaces and shifting tonal values to define regions, rather than relying on rigid lines. It is designed to feel like a high-end physical console—tactile, deep, and authoritative.

---

## 2. Colors & Surface Architecture

### The Palette
We utilize a sophisticated range of deep charcoals and vibrant accents to maintain high legibility without eye strain.

*   **Primary (Action):** `primary` (#c49aff) / `secondary` (#58a6ff). Use these for high-intent actions only.
*   **Neutral Core:** `background` (#0a0e14) and `surface` (#0a0e14).
*   **Syntax Palette:**
    *   *Strings:* `tertiary` (#ebffe7)
    *   *Numbers/Booleans:* `secondary_fixed` (#b6d4ff)
    *   *Keys:* `primary_fixed` (#bc8cff)
    *   *Keywords:* `error_on_container` (#ffb2b9)

### The "No-Line" Rule
Standard 1px borders are strictly prohibited for sectioning. Layout boundaries must be defined through **Background Color Shifts**. 
*   To separate a sidebar from the main editor, transition from `surface` (#0a0e14) to `surface_container_low` (#0f141a).
*   Structure is felt through contrast, not drawn with lines.

### Surface Hierarchy & Nesting
Treat the UI as a series of nested obsidian sheets. 
1.  **Level 0 (Base):** `surface_dim` — The absolute foundation.
2.  **Level 1 (Panels):** `surface_container` — Sidebars and toolbars.
3.  **Level 2 (Active Areas):** `surface_container_high` — The active code editor or focused input.
4.  **Level 3 (Floating):** `surface_container_highest` — Context menus and tooltips.

### The "Glass & Gradient" Rule
For floating elements (like the mobile collapsible toolbar), use a **Glassmorphism** effect:
*   **Background:** `surface_variant` (#20262f) at 70% opacity.
*   **Effect:** `backdrop-blur: 12px`.
*   **Signature Texture:** Primary CTAs should utilize a subtle linear gradient from `primary` (#c49aff) to `primary_dim` (#b687f9) at a 135-degree angle to provide a "jeweled" depth.

---

## 3. Typography
The system uses a dual-font strategy to distinguish between "Interface" (Inter) and "Data" (JetBrains Mono).

*   **Display (Space Grotesk):** Used for branding and large section headers. The wide tracking and geometric forms create an editorial feel.
*   **Interface (Inter):** Used for all UI labels, buttons, and navigation. 
    *   *Body-MD:* 0.875rem (The workhorse for labels).
    *   *Label-SM:* 0.6875rem (Used for metadata, strictly uppercase with +5% letter spacing).
*   **Code (JetBrains Mono):** Reserved strictly for the TOON editor and syntax-specific displays. It provides the technical "skeleton" of the experience.

---

## 4. Elevation & Depth

### The Layering Principle
Depth is achieved by stacking `surface-container` tiers. For example, a code snippet card (using `surface_container_lowest`) placed on a workspace background (`surface_container_low`) creates a natural inset look.

### Ambient Shadows
Avoid black shadows. Use a "Tinted Ambient" approach:
*   **Shadow Color:** `surface_container_highest` at 40% opacity.
*   **Properties:** `0px 12px 32px`. This mimics natural light diffusion in a dark environment.

### The "Ghost Border" Fallback
Where separation is functionally required but a color shift is too subtle, use a **Ghost Border**:
*   **Token:** `outline_variant` (#44484f).
*   **Opacity:** 15% - 20%.
*   **Weight:** 1px.
*   **Note:** Never use 100% opaque outlines.

---

## 5. Components

### The Formatter Editor (Core Component)
*   **Background:** `surface_container_low`.
*   **Active Line Highlight:** `surface_bright` (#262c36) at 30% opacity. No border.
*   **Gutter:** `surface_dim` with `on_surface_variant` text.

### Buttons
*   **Primary:** Gradient fill (`primary` to `primary_dim`), `on_primary` text. Radius: `md` (0.375rem).
*   **Secondary:** Ghost style. No fill, `outline_variant` ghost border (20% opacity), `primary` text.
*   **Mobile Factor:** All buttons must maintain a 44px hit-area, even if the visual container is smaller.

### Chips (Token Tags)
*   **Style:** `surface_container_highest` background, no border.
*   **Typography:** `label-sm`.
*   **Radius:** `full` (9999px) for a soft, pill-shaped look that contrasts against the angularity of the code.

### Inputs & Text Areas
*   **Default State:** `surface_container_highest` background. No visible border.
*   **Focus State:** A 2px "Glow" using `secondary` (#58a6ff) at 30% opacity, achieved via `box-shadow`, not `border`.

### Lists & Sidebars
*   **Rule:** Forbid divider lines.
*   **Separation:** Use `spacing-4` (0.9rem) vertical gaps or `surface` shifts to distinguish between list items.

---

## 6. Do's and Don'ts

### Do
*   **DO** use whitespace as a structural element. If a section feels crowded, increase the `spacing` token rather than adding a line.
*   **DO** use `surface_bright` for hover states to create a "lifting" effect.
*   **DO** lean into the "Mobile-First" drawer system. On small screens, all configuration panels should slide up as bottom sheets (`surface_container_high`) with a `backdrop-blur` overlay.

### Don'ts
*   **DON'T** use pure white (#FFFFFF) for text. Use `on_surface` (#f1f3fc) to reduce glare.
*   **DON'T** use the `DEFAULT` rounding (4px) for everything. Use `xl` (0.75rem) for large containers and `md` (0.375rem) for interactive elements to create visual hierarchy.
*   **DON'T** use standard scrollbars. Use themed, slim scrollbars using `surface_variant` for the thumb to ensure they don't break the obsidian aesthetic.