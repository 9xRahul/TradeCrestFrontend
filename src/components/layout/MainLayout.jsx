import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { TradingCanvasBackground } from '../background/TradingCanvasBackground';
import { WhatsAppWidget } from '../common/WhatsAppWidget';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

/**
 * Shared application shell wrapping all pages over the 3D Three.js trading canvas.
 */
export function MainLayout() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash && pathname === '/') {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return (
    <div className="tc-app-shell">
      <TradingCanvasBackground />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <WhatsAppWidget />
    </div>
  );
}
