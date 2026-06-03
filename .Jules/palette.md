
## 2024-05-18 - Form Accessibility without Explicit Labels
**Learning:** This app heavily uses forms where input fields rely solely on visual placeholders for context, lacking explicit `<label>` tags. This pattern completely hides context from screen readers and severely breaks form accessibility.
**Action:** When creating or modifying forms in this design system, always ensure `aria-label` attributes are added directly to the `<input>`, `<select>`, and `<textarea>` elements if an explicit `<label>` is intentionally omitted for styling purposes.
