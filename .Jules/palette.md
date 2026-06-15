## 2024-06-14 - Missing ARIA labels in form with visual placeholders
**Learning:** Forms in this application often rely on visual placeholders instead of explicit `<label>` tags. This pattern causes issues for screen readers.
**Action:** Always ensure `aria-label` attributes are added to all inputs, selects, and textareas to maintain accessibility when explicit labels are missing.
