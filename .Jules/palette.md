## 2025-05-09 - Accessible Form Notifications & Inputs
**Learning:** Relying on native `alert()` for form submissions creates a jarring, inaccessible UX that traps screen reader focus. Additionally, forms using only placeholders without `aria-label` or `<label>` elements are inaccessible to assistive technologies.
**Action:** Use a toast notification library (like `sonner`) for non-blocking feedback and ensure all input fields have `aria-label` attributes when visual labels are omitted.
