import { Gift, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { EmailNote } from "@/components/EmailNote";
import { GIFT_VOUCHER, VOUCHER_REQUEST_URL } from "@/lib/booking";

export const GiftVoucher = () => (
  <Card className="max-w-3xl mx-auto bg-background border-primary/40 shadow-glow">
    <CardContent className="p-6 md:p-10 flex flex-col items-center text-center">
      <Gift className="w-10 h-10 text-primary mb-4" />
      <h2 className="font-heading font-black text-3xl md:text-4xl text-foreground mb-4 tracking-tight">
        Gift 4 hula hoop classes, <span className="text-primary">{GIFT_VOUCHER.price}</span>
      </h2>
      <p className="text-muted-foreground max-w-xl mb-3">
        Hula Hoop - Beginners in Berlin, 90 minutes each. Small group, hoops provided. Classes start in 2027, and the
        voucher is valid until {GIFT_VOUCHER.validUntil}.
      </p>
      <p className="text-foreground font-medium max-w-xl mb-6">
        You get the voucher as a PDF.
        {new Date() < GIFT_VOUCHER.christmasDeadline && " Order by 24 December, 15:00, to have it for Christmas Eve."}
      </p>
      <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto mb-4">
        <Button variant="flow" size="lg" asChild>
          <a href={VOUCHER_REQUEST_URL}><Mail className="mr-2" />Order by email</a>
        </Button>
        <Button variant="outline" size="lg" asChild>
          <a href="https://www.instagram.com/findingyourflow.de/" target="_blank" rel="noopener noreferrer">Order on Instagram</a>
        </Button>
      </div>
      <EmailNote>I'll reply with how to pay.</EmailNote>
    </CardContent>
  </Card>
);
