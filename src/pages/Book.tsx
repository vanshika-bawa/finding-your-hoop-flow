import { Navigation } from "@/components/ui/navigation";
import { BookingOptions } from "@/components/BookingOptions";
import { Footer } from "@/components/Footer";

export default function Book() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-24 md:pt-28 pb-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-8">
            <h1 className="font-heading font-bold text-4xl md:text-5xl text-foreground mb-3">
              Book a <span className="text-primary">Class</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Choose a class and send your request. I'll reply with your spot.
            </p>
          </div>
          <BookingOptions />
        </div>
      </main>
      <Footer />
    </div>
  );
}
