
## 2024-05-27 - Forms using Visual Placeholders require ARIA labels
**Learning:** Forms in this application often rely on visual placeholders or default choices (for `<select>` tags) instead of explicit `<label>` tags. This pattern causes issues for screen readers since they cannot uniquely identify the form field.
**Action:** Always ensure `aria-label` attributes are added to all inputs and form fields when explicit `<label>` tags are missing to maintain accessibility.
