import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { HashRouter, Navigate, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Book from "./pages/Book";
import Impressum from "./pages/Impressum";
import Privacy from "./pages/Privacy";
import Order from "./pages/Order";
import Thanks from "./pages/Thanks";
import Withdraw from "./pages/Withdraw";
import NotFound from "./pages/NotFound";
import { ScrollManager } from "./components/ScrollManager";
import { canPayOnline } from "./lib/booking";
import { legalReady } from "./lib/legal";

const App = () => (
  <TooltipProvider>
    <Toaster />
    <Sonner />
    <HashRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/about" element={<About />} />
        {/* Old page addresses that may still be linked or bookmarked */}
        <Route path="/workshops" element={<Navigate to="/" state={{ scrollTo: "classes" }} replace />} />
        <Route path="/testimonials" element={<Navigate to="/about" replace />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/book" element={<Book />} />
        {legalReady && <Route path="/impressum" element={<Impressum />} />}
        {legalReady && <Route path="/privacy" element={<Privacy />} />}
        {legalReady && <Route path="/withdraw" element={<Withdraw />} />}
        {/* Without a PayPal link, the offer on the home page explains how to order */}
        <Route path="/order" element={canPayOnline ? <Order /> : <Navigate to="/" state={{ scrollTo: "offer" }} replace />} />
        <Route path="/thanks" element={<Thanks />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <ScrollManager />
    </HashRouter>
  </TooltipProvider>
);

export default App;
