import { useEffect } from "react";
import { Navigation } from "@/components/ui/navigation";
import { BookingOptions } from "@/components/BookingOptions";
import { Footer } from "@/components/Footer";

export default function Book() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h1 className="font-heading font-bold text-4xl md:text-6xl text-foreground mb-6">
              Book a <span className="text-primary">Class</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join a group class or get personal coaching.
            </p>
          </div>
          <BookingOptions />
        </div>
      </main>
      <Footer />
    </div>
  );
}
