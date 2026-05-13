## 2024-05-14 - Alert Replacement
**Learning:** Native `alert()` calls block the main thread and provide a jarring user experience, especially on modern React applications.
**Action:** Always replace native alerts with toast notifications using the existing `sonner` library. Combine this with loading states on buttons (using `lucide-react` icons and `disabled` states) to prevent double submissions and provide immediate feedback.
