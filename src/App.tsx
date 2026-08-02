import { Suspense, lazy } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";

// Route-level code splitting: only the visited page's JS is downloaded.
const NotFound = lazy(() => import("./pages/NotFound.tsx"));
const KeywordGenerator = lazy(() => import("./pages/KeywordGenerator.tsx"));
const DescriptionGenerator = lazy(() => import("./pages/DescriptionGenerator.tsx"));
const About = lazy(() => import("./pages/About.tsx"));
const Contact = lazy(() => import("./pages/Contact.tsx"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy.tsx"));
const TermsOfService = lazy(() => import("./pages/TermsOfService.tsx"));
const Disclaimer = lazy(() => import("./pages/Disclaimer.tsx"));
const ChannelNameGenerator = lazy(() => import("./pages/ChannelNameGenerator.tsx"));
const ScriptGenerator = lazy(() => import("./pages/ScriptGenerator.tsx"));
const HashtagGenerator = lazy(() => import("./pages/HashtagGenerator.tsx"));
const MoneyCalculator = lazy(() => import("./pages/MoneyCalculator.tsx"));
const TitleGenerator = lazy(() => import("./pages/TitleGenerator.tsx"));
const Blog = lazy(() => import("./pages/Blog.tsx"));
const BlogPost = lazy(() => import("./pages/BlogPost.tsx"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Suspense fallback={<div className="min-h-screen bg-background" />}>
        <Routes>
          <Route path="/" element={<Index />} />
        <Route path="/youtube-title-generator" element={<TitleGenerator />} />
        <Route path="/youtube-keyword-generator" element={<KeywordGenerator />} />
        <Route path="/youtube-description-generator" element={<DescriptionGenerator />} />
        <Route path="/youtube-channel-name-generator" element={<ChannelNameGenerator />} />
        <Route path="/youtube-script-generator" element={<ScriptGenerator />} />
        <Route path="/youtube-hashtag-generator" element={<HashtagGenerator />} />
        <Route path="/youtube-money-calculator" element={<MoneyCalculator />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-of-service" element={<TermsOfService />} />
        <Route path="/disclaimer" element={<Disclaimer />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
