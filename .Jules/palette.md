## 2024-05-26 - Form Accessibility Without Explicit Labels
**Learning:** The Contact form in this application relies entirely on visual placeholders for context instead of explicit `<label>` tags. This pattern makes forms completely inaccessible to screen readers out-of-the-box.
**Action:** Always ensure `aria-label` attributes are added to all form inputs, selects, and textareas when visual placeholders are used instead of explicit labels.
