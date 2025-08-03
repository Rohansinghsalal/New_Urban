import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import { CityDetailPage } from "./pages/CityDetailPage";
import { InsightsPage } from "./pages/InsightsPage";
import { DisclaimerPage } from "./pages/DisclaimerPage";
import { ProjectDescriptionPage } from "./pages/ProjectDescriptionPage";
import { PlaceholderPage } from "./pages/PlaceholderPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/city/:cityId" element={<CityDetailPage />} />
          <Route path="/insights" element={<InsightsPage />} />
          <Route path="/disclaimer" element={<DisclaimerPage />} />
          <Route
            path="/project-description"
            element={<ProjectDescriptionPage />}
          />
          <Route
            path="/compare-features"
            element={
              <PlaceholderPage
                title="Compare Features"
                activeTab="compare-features"
              />
            }
          />
          <Route
            path="/events"
            element={<PlaceholderPage title="Events" activeTab="events" />}
          />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
