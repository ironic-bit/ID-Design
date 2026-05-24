## 2024-05-24 - Accessibility: Missing ARIA Labels for visually placeholder-only forms
**Learning:** Forms in this application often rely on visual placeholders instead of explicit `<label>` tags, which creates a critical accessibility barrier for screen readers as they cannot announce the field's purpose.
**Action:** Always ensure `aria-label` attributes are added to all inputs (including `input`, `select`, and `textarea`) to maintain accessibility when explicit `<label>` elements are intentionally omitted for design reasons.
