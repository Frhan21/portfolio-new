import type { ReactNode } from 'react';
import Navbar from '@/app/components/navbar';
import Footer from '@/app/components/footer';

export default function PortfolioLayout({ children }: { children: ReactNode }) {
  return (
    <div className="public-shell">
      <a href="#main-content" className="public-skip">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" className="public-container public-listing-main">
        {children}
      </main>
      <Footer />
    </div>
  );
}
