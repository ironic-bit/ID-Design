## 2025-05-18 - Form Accessibility without Explicit Labels
**Learning:** The contact form in this application relies on visual placeholders instead of explicit `<label>` tags for design reasons. While visually clean, this causes issues for screen reader users who cannot easily associate the input fields with their purpose.
**Action:** When explicit `<label>` tags are omitted for aesthetic reasons, always ensure `aria-label` attributes are added to all inputs, selects, and textareas to maintain accessibility for assistive technologies.
