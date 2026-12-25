import { ArrowRight, Mail, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { EmailNote } from "@/components/EmailNote";
import { NEW_YEAR_OFFER, OFFER_REQUEST_URL, canPayOnline } from "@/lib/booking";

export const NewYearOffer = () => (
  <Card className="max-w-3xl mx-auto bg-background border-primary/40 shadow-glow">
    <CardContent className="p-6 md:p-10 flex flex-col items-center text-center">
      <Sparkles className="w-10 h-10 text-primary mb-4" />
      <p className="text-primary font-semibold mb-2">New Year offer</p>
      <h2 className="font-heading font-black text-3xl md:text-4xl text-foreground mb-4 tracking-tight">
        4 hula hoop classes, <span className="text-primary">{NEW_YEAR_OFFER.price}</span>
      </h2>
      <p className="text-muted-foreground max-w-xl mb-3">
        Hula Hoop - Beginners in Berlin, 90 minutes each. Small group, hoops provided. That's{" "}
        {NEW_YEAR_OFFER.pricePerClass} per class instead of {NEW_YEAR_OFFER.singlePrice}.
      </p>
      <p className="text-foreground font-medium max-w-xl mb-6">
        For yourself or as a gift. Classes start in 2027. You get a PDF voucher, valid until {NEW_YEAR_OFFER.validUntil}.
      </p>
      {canPayOnline ? (
        <>
          <Button variant="flow" size="lg" className="w-full sm:w-auto mb-4" asChild>
            <Link to="/order">Get 4 classes <ArrowRight className="ml-2" /></Link>
          </Button>
          <p className="text-xs text-muted-foreground">
            Pay with PayPal. Prefer bank transfer or have a question?{" "}
            <a href={OFFER_REQUEST_URL} className="text-primary hover:underline">Order by email</a>.
          </p>
        </>
      ) : (
        <>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto mb-4">
            <Button variant="flow" size="lg" asChild>
              <a href={OFFER_REQUEST_URL}><Mail className="mr-2" />Order by email</a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="https://www.instagram.com/findingyourflow.de/" target="_blank" rel="noopener noreferrer">Order on Instagram</a>
            </Button>
          </div>
          <EmailNote>I'll reply with how to pay.</EmailNote>
        </>
      )}
    </CardContent>
  </Card>
);
