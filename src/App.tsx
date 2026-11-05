import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import { MotionConfig } from "framer-motion";

// Lazy-load sub-pages to reduce initial bundle size
const DroneDelivery = lazy(() => import("./pages/DroneDelivery"));
const Marketplace = lazy(() => import("./pages/AuthenticatedMarketplace"));
const BusTracker = lazy(() => import("./pages/BusTracker"));
const SchoolPortal = lazy(() => import("./pages/SchoolPortal"));
const NotFound = lazy(() => import("./pages/NotFound"));
const PortfolioAdmin = lazy(() => import("./pages/PortfolioAdmin"));
const ResetPassword = lazy(() => import("./pages/ResetPassword"));

const queryClient = new QueryClient();

const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="flex flex-col items-center gap-3">
      <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      <span className="text-sm text-muted-foreground font-body">Loading…</span>
    </div>
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <MotionConfig reducedMotion="user">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/index" element={<Index />} />
              <Route path="/admin" element={<PortfolioAdmin />} />
              <Route path="/reset-password" element={<ResetPassword />} />
              <Route path="/drone-delivery" element={<DroneDelivery />} />
              <Route path="/marketplace" element={<Marketplace />} />
              <Route path="/bus-tracker" element={<BusTracker />} />
              <Route path="/school-portal" element={<SchoolPortal />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </MotionConfig>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
