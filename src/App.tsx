
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import Index from "./pages/Index";
import ModuleDetail from "./pages/ModuleDetail";
import LearningPath from "./pages/LearningPath";
import About from "./pages/About";
import TrainingResources from "./pages/TrainingResources";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();
const SoftwareDevelopmentPath = lazy(() => import("./pages/SoftwareDevelopmentPath"));

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/" element={<Index />} />
              <Route path="/about" element={<About />} />
              <Route path="/training-resources" element={<TrainingResources />} />
              <Route path="/learning-path" element={<LearningPath />} />
              <Route
                path="/software-development-path"
                element={
                  <Suspense fallback={<p role="status" className="mx-auto max-w-7xl p-6 text-sm text-muted-foreground">Loading software development path…</p>}>
                    <SoftwareDevelopmentPath />
                  </Suspense>
                }
              />
              <Route 
                path="/module/:id" 
                element={
                  <ProtectedRoute>
                    <ModuleDetail />
                  </ProtectedRoute>
                } 
              />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
};

export default App;
