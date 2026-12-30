import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MainLayout } from '../components/layout/MainLayout';
import { CalculatorsPage } from '../pages/CalculatorsPage';
import { HomePage } from '../pages/HomePage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { ProductsPage } from '../pages/ProductsPage';
import { WebinarsPage } from '../pages/WebinarsPage';

/**
 * Central client-side router.
 * Home sections render on HomePage; standalone tools & hubs live on dedicated routes.
 */
export function AppRouter() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="courses" element={<HomePage initialSection="courses" />} />
          <Route path="about" element={<HomePage initialSection="about" />} />
          <Route path="contact" element={<HomePage initialSection="contact" />} />
          <Route path="calculators" element={<CalculatorsPage />} />
          <Route path="webinars" element={<WebinarsPage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
