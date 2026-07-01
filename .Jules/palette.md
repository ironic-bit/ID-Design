## 2024-06-30 - Form Accessibility
**Learning:** Forms in this application often rely on visual placeholders instead of explicit `<label>` tags to maintain a clean aesthetic. This creates a significant accessibility issue for screen readers.
**Action:** When working on forms, always ensure `aria-label` attributes are added to all inputs, selects, and textareas to maintain accessibility without disrupting the intended design pattern.
