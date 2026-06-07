## 2024-06-06 - Forms with Visual Placeholders Only
**Learning:** The forms in this application use visual placeholders without explicit `<label>` tags. This makes them inaccessible to screen readers out of the box.
**Action:** When creating or modifying forms that rely solely on placeholders, ensure that `aria-label` attributes are added to all `<input>`, `<select>`, and `<textarea>` elements.
