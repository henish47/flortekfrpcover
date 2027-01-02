import React, { useEffect } from 'react';
import { SpeedInsights } from "@vercel/speed-insights/react"
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import FloatingAction from './components/common/FloatingAction';
import { ModalProvider } from './context/ModalContext';
import LeadGenPopup from './components/common/LeadGenPopup';

const lazyPages = {
  Home,
  Products: React.lazy(() => import('./pages/Products')),
  Applications: React.lazy(() => import('./pages/Applications')),
  Contact: React.lazy(() => import('./pages/Contact')),
  About: React.lazy(() => import('./pages/About')),
  Reviews: React.lazy(() => import('./pages/Reviews')),
  SizeChartPage: React.lazy(() => import('./pages/SizeChartPage')),
  Installation: React.lazy(() => import('./pages/Installation')),
  Sitemap: React.lazy(() => import('./pages/Sitemap')),
  FAQPage: React.lazy(() => import('./pages/FAQPage')),
  NotFound: React.lazy(() => import('./pages/NotFound')),
  FRPManholeCovers: React.lazy(() => import('./pages/seo/FRPManholeCovers')),
  FRPDrainCovers: React.lazy(() => import('./pages/seo/FRPDrainCovers')),
  FRPCableTrenchCovers: React.lazy(() => import('./pages/seo/FRPCableTrenchCovers')),
  HeavyDutyFRPCovers: React.lazy(() => import('./pages/seo/HeavyDutyFRPCovers')),
  FRPCoverExporter: React.lazy(() => import('./pages/seo/FRPCoverExporter')),
  FRPCoverManufacturerIndia: React.lazy(() => import('./pages/seo/FRPCoverManufacturerIndia')),
  FRPCoverManufacturerGujarat: React.lazy(() => import('./pages/seo/FRPCoverManufacturerGujarat')),
  IndustrialFRPCovers: React.lazy(() => import('./pages/seo/IndustrialFRPCovers')),
  MunicipalFRPCovers: React.lazy(() => import('./pages/seo/MunicipalFRPCovers')),
  FRPvsCastIronCovers: React.lazy(() => import('./pages/seo/FRPvsCastIronCovers')),
  BlogIndex: React.lazy(() => import('./pages/blog/BlogIndex')),
  Top10Manufacturers: React.lazy(() => import('./pages/blog/Top10Manufacturers')),
  IndustrialApplications: React.lazy(() => import('./pages/blog/IndustrialApplications')),
  FRPvsCastIronComparison: React.lazy(() => import('./pages/blog/FRPvsCastIronComparison')),
  HowToChoose: React.lazy(() => import('./pages/blog/HowToChoose')),
  MunicipalBenefits: React.lazy(() => import('./pages/blog/MunicipalBenefits')),
  PriceGuide: React.lazy(() => import('./pages/blog/PriceGuide')),
  HeavyDutyFeatures: React.lazy(() => import('./pages/blog/HeavyDutyFeatures')),
  ReplacingCastIron: React.lazy(() => import('./pages/blog/ReplacingCastIron')),
  LoadClassesGuide: React.lazy(() => import('./pages/blog/LoadClassesGuide')),
  SizeSelectionGuide: React.lazy(() => import('./pages/blog/SizeSelectionGuide')),
  FRPvsRCCCovers: React.lazy(() => import('./pages/blog/FRPvsRCCCovers')),
};

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Low-footprint CSS fallback loader
const LoadingFallback = () => (
  <div className="flex flex-col items-center justify-center min-h-[60vh] py-12">
    <div className="w-10 h-10 border-4 border-[#1B8036]/20 border-t-[#1B8036] rounded-full animate-spin"></div>
    <span className="mt-4 text-xs font-bold text-gray-500 uppercase tracking-widest animate-pulse">Loading...</span>
  </div>
);

function App() {
  return (
    <Router>
      <AppShell />
    </Router>
  );
}

export const AppShell = ({ isSSR = false, pages = lazyPages }) => {
  return (
    <ModalProvider>
      <ScrollToTop />
      <AppContent isSSR={isSSR} pages={pages} />
    </ModalProvider>
  );
};

const AppContent = ({ isSSR = false, pages = lazyPages }) => {
  const P = pages;
  const routeElements = (
    <Routes>
      <Route path="/" element={<P.Home />} />
      <Route path="/about" element={<P.About />} />
      <Route path="/products" element={<P.Products />} />
      <Route path="/products/:id" element={<Navigate to="/products" replace />} />
      <Route path="/sizes" element={<P.SizeChartPage />} />
      <Route path="/installation" element={<P.Installation />} />
      <Route path="/applications" element={<P.Applications />} />
      <Route path="/reviews" element={<P.Reviews />} />
      <Route path="/contact" element={<P.Contact />} />
      <Route path="/sitemap" element={<P.Sitemap />} />
      <Route path="/faq" element={<P.FAQPage />} />
      <Route path="/frp-manhole-covers" element={<P.FRPManholeCovers />} />
      <Route path="/frp-drain-covers" element={<P.FRPDrainCovers />} />
      <Route path="/frp-cable-trench-covers" element={<P.FRPCableTrenchCovers />} />
      <Route path="/heavy-duty-frp-covers" element={<P.HeavyDutyFRPCovers />} />
      <Route path="/frp-cover-exporter" element={<P.FRPCoverExporter />} />
      <Route path="/frp-cover-manufacturer-india" element={<P.FRPCoverManufacturerIndia />} />
      <Route path="/frp-cover-manufacturer-gujarat" element={<P.FRPCoverManufacturerGujarat />} />
      <Route path="/industrial-frp-covers" element={<P.IndustrialFRPCovers />} />
      <Route path="/municipal-frp-covers" element={<P.MunicipalFRPCovers />} />
      <Route path="/frp-vs-cast-iron-covers" element={<P.FRPvsCastIronCovers />} />

      {/* Blog Routes */}
      <Route path="/blog" element={<P.BlogIndex />} />
      <Route path="/blog/top-10-frp-manhole-cover-manufacturers-india" element={<P.Top10Manufacturers />} />
      <Route path="/blog/best-frp-manhole-covers-industrial-applications" element={<P.IndustrialApplications />} />
      <Route path="/blog/frp-vs-cast-iron-manhole-covers-comparison" element={<P.FRPvsCastIronComparison />} />
      <Route path="/blog/how-to-choose-right-frp-manhole-cover" element={<P.HowToChoose />} />
      <Route path="/blog/benefits-frp-covers-municipal-projects" element={<P.MunicipalBenefits />} />
      <Route path="/blog/frp-cover-price-guide-india" element={<P.PriceGuide />} />
      <Route path="/blog/heavy-duty-frp-covers-features-applications" element={<P.HeavyDutyFeatures />} />
      <Route path="/blog/why-frp-covers-replacing-cast-iron" element={<P.ReplacingCastIron />} />
      <Route path="/blog/b125-vs-c250-vs-d400-load-classes" element={<P.LoadClassesGuide />} />
      <Route path="/blog/frp-manhole-cover-size-selection-guide" element={<P.SizeSelectionGuide />} />
      <Route path="/blog/frp-vs-rcc-manhole-covers" element={<P.FRPvsRCCCovers />} />

      <Route path="*" element={<P.NotFound />} />
    </Routes>
  );

  return (
    <div className="flex flex-col min-h-screen font-sans bg-white text-[#333333] pb-14 md:pb-0">
      <Header />
      <main className="flex-grow">
        {isSSR ? routeElements : (
          <React.Suspense fallback={<LoadingFallback />}>
            {routeElements}
          </React.Suspense>
        )}
      </main>
      <FloatingAction />
      <LeadGenPopup />
      <Footer />
      {!isSSR && <SpeedInsights />}
    </div>
  );
};
export default App;
