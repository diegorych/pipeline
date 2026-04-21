
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";
import StyleGuide from "./pages/StyleGuide";
import VSL from "./pages/VSL";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Home2 from "./pages/Home2";
import CaseStudy from "./pages/CaseStudy";
import CaseStudyLifeIntl from "./pages/CaseStudyLifeIntl";
import CaseStudyMackinac from "./pages/CaseStudyMackinac";

const queryClient = new QueryClient();

const App = () => {
  console.log('App: Component rendering');
  return (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Home2 />} />
            <Route path="/home2" element={<Navigate to="/" replace />} />
            <Route path="/home" element={<Index />} />
            <Route path="/case-studies/everraise" element={<CaseStudy />} />
            <Route path="/case-studies/life-international" element={<CaseStudyLifeIntl />} />
            <Route path="/case-studies/mackinac" element={<CaseStudyMackinac />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/style-guide" element={<StyleGuide />} />
            <Route path="/vsl" element={<VSL />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/terms" element={<NotFound />} />
            <Route path="/privacy" element={<NotFound />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
  );
};

export default App;

