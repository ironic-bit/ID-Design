## 2024-05-18 - Form Accessibility
**Learning:** Found that placeholder-only forms require explicit `aria-label` attributes to be accessible to screen readers, as placeholders do not provide semantic meaning on their own.
**Action:** Added `aria-label` to input, select, and textarea elements in Contact.tsx form to improve screen reader accessibility without changing visual layout.
