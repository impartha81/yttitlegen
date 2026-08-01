import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import KeywordGenerator from "./pages/KeywordGenerator.tsx";
import DescriptionGenerator from "./pages/DescriptionGenerator.tsx";
import About from "./pages/About.tsx";
import Contact from "./pages/Contact.tsx";
import PrivacyPolicy from "./pages/PrivacyPolicy.tsx";
import TermsOfService from "./pages/TermsOfService.tsx";
import Disclaimer from "./pages/Disclaimer.tsx";
import ChannelNameGenerator from "./pages/ChannelNameGenerator.tsx";
import ScriptGenerator from "./pages/ScriptGenerator.tsx";
import HashtagGenerator from "./pages/HashtagGenerator.tsx";
import MoneyCalculator from "./pages/MoneyCalculator.tsx";
import TitleGenerator from "./pages/TitleGenerator.tsx";
import Blog from "./pages/Blog.tsx";
import BlogPost from "./pages/BlogPost.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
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
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
