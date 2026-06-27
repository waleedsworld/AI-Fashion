
import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { WardrobeProvider } from "./hooks/useWardrobe";
import { Header } from "./components/header";
import { Footer } from "./components/footer";
import { ScrollToTop } from "./components/scroll-to-top";
import { ScrollProgress } from "./components/scroll-progress";
import { Toaster } from "./components/ui/toaster";
import { RouteFallback } from "./components/route-fallback";
import "./App.css";

// Route-level code splitting: each page becomes its own async chunk so the
// initial bundle only ships the app shell + the landing page's dependencies.
const Index = lazy(() => import("./pages/Index"));
const Outfits = lazy(() => import("./pages/Outfits"));
const Inspirations = lazy(() => import("./pages/Inspirations"));
const ColorStudio = lazy(() => import("./pages/ColorStudio"));
const StyleAdvice = lazy(() => import("./pages/StyleAdvice"));
const Profile = lazy(() => import("./pages/Profile"));
const Wardrobe = lazy(() => import("./pages/Wardrobe"));
const NotFound = lazy(() => import("./pages/NotFound"));
const PaymentCallback = lazy(() => import("./pages/PaymentCallback"));
const Accounts = lazy(() => import("./pages/Accounts"));

function App() {
  return (
    <WardrobeProvider>
      <BrowserRouter>
        <ScrollToTop />
        <ScrollProgress />
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        <div className="flex flex-col min-h-screen w-full">
          <Header />
          <main id="main-content" tabIndex={-1} className="flex-grow w-full">
            <Suspense fallback={<RouteFallback />}>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/style-advice" element={<StyleAdvice />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/outfits" element={<Outfits />} />
                <Route path="/inspirations" element={<Inspirations />} />
                <Route path="/color-studio" element={<ColorStudio />} />
                <Route path="/wardrobe" element={<Wardrobe />} />
                <Route path="/accounts" element={<Accounts />} />
                <Route path="/payment-callback" element={<PaymentCallback />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
          <Toaster />
        </div>
      </BrowserRouter>
    </WardrobeProvider>
  );
}

export default App;
