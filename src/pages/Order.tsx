import { Link } from "react-router-dom";
import { Navigation } from "@/components/ui/navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { LEGAL, PRICE_NOTE } from "@/lib/legal";
import { GROUP_CLASSES, NEW_YEAR_OFFER, OFFER_REQUEST_URL, PAYPAL_PAYMENT_URL } from "@/lib/booking";

const included = [
  `4 ${GROUP_CLASSES[0].name} classes, ${GROUP_CLASSES[0].duration} each`,
  `Small group (${GROUP_CLASSES[0].capacity}) in Berlin, hoops provided`,
  "Classes start in 2027. I'll email you the studio and dates",
  `PDF voucher by email, valid until ${NEW_YEAR_OFFER.validUntil}`,
];

/** Last step before PayPal. German law wants the offer, total and withdrawal right shown right above the button. */
export default function Order() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-28 pb-16">
        <div className="container mx-auto px-6 max-w-xl">
          <h1 className="font-heading font-bold text-4xl md:text-5xl text-foreground mb-8 text-center">
            Your <span className="text-primary">order</span>
          </h1>
          <Card className="bg-card border-primary/40">
            <CardContent className="p-6 md:p-8">
              <h2 className="font-heading font-semibold text-xl text-foreground mb-3">New Year offer</h2>
              <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground mb-6">
                {included.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <p className="text-sm text-muted-foreground mb-6">
                The voucher goes to your PayPal email address, in your name. Is it a gift? After paying, just email me the
                name to put on it.
              </p>
              <p className="text-sm text-muted-foreground mb-6">
                You can withdraw within 14 days. See your{" "}
                <Link to="/withdraw" className="text-primary hover:underline">right of withdrawal</Link> and the{" "}
                <Link to="/privacy" className="text-primary hover:underline">privacy policy</Link>. You're buying from{" "}
                {LEGAL.name}, <Link to="/impressum" className="text-primary hover:underline">contact details</Link>.
              </p>
              <div className="flex items-baseline justify-between border-t border-border pt-4 text-foreground">
                <span className="font-semibold">Total</span>
                <span className="font-heading font-black text-3xl">{NEW_YEAR_OFFER.price}</span>
              </div>
              {LEGAL.vatStatus && <p className="text-xs text-muted-foreground mt-1 mb-6">{PRICE_NOTE[LEGAL.vatStatus]}</p>}
              {/* The label must say that ordering costs money, so don't change it to "Continue" or "PayPal" */}
              <Button variant="flow" size="lg" className="w-full" asChild>
                <a href={PAYPAL_PAYMENT_URL}>Buy now</a>
              </Button>
              <p className="text-xs text-muted-foreground text-center mt-3">
                You pay securely on PayPal's page. No PayPal?{" "}
                <a href={OFFER_REQUEST_URL} className="text-primary hover:underline">Order by email</a> and pay by bank transfer.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
