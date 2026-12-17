import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MainLayout } from '../components/layout/MainLayout';
import { HomePage } from '../pages/HomePage';
import { NotFoundPage } from '../pages/NotFoundPage';

/**
 * Central client-side router.
 * All primary sections render on the unified HomePage and scroll directly to
 * the matching section when accessed by route or anchor.
 */
export function AppRouter() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="courses" element={<HomePage initialSection="courses" />} />
          <Route path="about" element={<HomePage initialSection="academy" />} />
          <Route path="contact" element={<HomePage initialSection="contact" />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
