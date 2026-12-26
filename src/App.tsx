import { industrialPath, legacyTrainingPaths } from "./lib/site";
import { applyRouteMetadata } from "./lib/seo";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { Suspense, lazy, useEffect } from "react";
import { MotionConfig } from "framer-motion";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// Lazy load pages for better performance
const Careers = lazy(() => import("./pages/Careers"));
const Contact = lazy(() => import("./pages/Contact"));
const Platforms = lazy(() => import("./pages/Platforms"));
const Trainings = lazy(() => import("./pages/Trainings"));
const IndustrialTraining = lazy(() => import("./pages/IndustrialTraining"));

// Loading component
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center" role="status" aria-label="Loading page">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
  </div>
);

function LegacyTrainingRedirect() {
  const { search, hash } = useLocation();
  return <Navigate replace to={{ pathname: industrialPath, search, hash }} />;
}

function RouteScroll() {
  const { pathname, hash, search } = useLocation();
  useEffect(() => applyRouteMetadata(pathname), [pathname]);
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    const scroll = () => {
      const target = document.getElementById(hash.slice(1));
      if (!target) return false;
      target.scrollIntoView({ block: "start" });
      return true;
    };
    // A lazy route can mount after the browser has tried to resolve the fragment.
    if (scroll()) {
      // Web fonts can change the height of all preceding sections on first visit.
      let active = true;
      const y = window.scrollY;
      document.fonts?.ready.then(() => {
        if (active && Math.abs(window.scrollY - y) < 2) scroll();
      });
      return () => { active = false; };
    }
    const observer = new MutationObserver(() => {
      if (scroll()) observer.disconnect();
    });
    observer.observe(document.getElementById("root")!, { childList: true, subtree: true });
    const timeout = window.setTimeout(() => observer.disconnect(), 5000);
    return () => {
      observer.disconnect();
      window.clearTimeout(timeout);
    };
  }, [pathname, hash, search]);
  return null;
}

const App = () => (
  <MotionConfig reducedMotion="user">
    <RouteScroll />
    <Routes>
      <Route path="/" element={<Index />} />
      <Route
        path="/careers"
        element={
          <Suspense fallback={<PageLoader />}>
            <Careers />
          </Suspense>
        }
      />
      <Route
        path="/contact"
        element={
          <Suspense fallback={<PageLoader />}>
            <Contact />
          </Suspense>
        }
      />
      <Route
        path="/trainings"
        element={
          <Suspense fallback={<PageLoader />}>
            <Trainings />
          </Suspense>
        }
      />
      <Route path="/platforms" element={<Suspense fallback={<PageLoader />}><Platforms /></Suspense>} />
      {legacyTrainingPaths.map(path => (
        <Route key={path} path={path} element={<LegacyTrainingRedirect />} />
      ))}
      <Route
        path={industrialPath}
        element={
          <Suspense fallback={<PageLoader />}>
            <IndustrialTraining />
          </Suspense>
        }
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </MotionConfig>
);

export default App;
