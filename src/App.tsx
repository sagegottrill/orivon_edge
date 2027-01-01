import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import CoreSkillsTrack from "./pages/CoreSkillsTrack";
import CorporateTrack from "./pages/CorporateTrack";
import JoinHub from "./pages/JoinHub";
import Company from "./pages/Company";
import Projects from "./pages/Projects";
import CaseStudy from "./pages/CaseStudy";
import Products from "./pages/Products";
import Product from "./pages/Product";
import TeraSiftFeedback from "./pages/TeraSiftFeedback";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Privacy from "./pages/Privacy";
import AccountDeletion from "./pages/AccountDeletion";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import ScrollToTop from "@/components/ScrollToTop";
import RouteMeta from "@/components/RouteMeta";

const App = () => {
  return (
    <ThemeProvider defaultTheme="light">
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <RouteMeta />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/core-skills-track" element={<CoreSkillsTrack />} />
            <Route path="/corporate-track" element={<CorporateTrack />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/tera-sift/feedback" element={<TeraSiftFeedback />} />
            <Route path="/projects/:slug" element={<CaseStudy />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:slug" element={<Product />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/join-hub" element={<JoinHub />} />
            <Route path="/company" element={<Company />} />
            <Route path="/privacy" element={<Privacy />} />
            {/* /delete-account and /delete-data are the paths VisaPaper and the
                store listings already use; they render the same page so a link
                from either never 404s. */}
            <Route path="/account-deletion" element={<AccountDeletion />} />
            <Route path="/delete-account" element={<AccountDeletion />} />
            <Route path="/delete-data" element={<AccountDeletion />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  );
};

export default App;
