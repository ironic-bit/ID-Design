# Update App.tsx
sed -i "s/import { Routes, Route } from 'react-router-dom'/import { Routes, Route } from 'react-router-dom'\nimport { Toaster } from 'sonner'/" src/App.tsx
sed -i "s/      <Footer \/>/      <Footer \/>\n      <Toaster position=\"top-center\" \/>/" src/App.tsx
