import { Mail } from "lucide-react";
import { Navigation } from "@/components/ui/navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { VOUCHER_DETAILS_URL } from "@/lib/booking";

/** PayPal sends buyers back here. The page can't check the payment, so it doesn't claim that it arrived. */
export default function Thanks() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-28 pb-16">
        <div className="container mx-auto px-6 max-w-xl text-center">
          <h1 className="font-heading font-bold text-4xl md:text-5xl text-foreground mb-6">
            Thank <span className="text-primary">you!</span>
          </h1>
          <p className="text-muted-foreground mb-4">
            PayPal emails you a receipt for your payment. I'll then send your PDF voucher to the same address, and the
            studio and dates for your classes.
          </p>
          <p className="text-foreground font-medium mb-6">Is it a gift, or should it go to another email address?</p>
          <Button variant="flow" size="lg" asChild>
            <a href={VOUCHER_DETAILS_URL}><Mail className="mr-2" />Send voucher details</a>
          </Button>
        </div>
      </main>
      <Footer />
    </div>
  );
}
